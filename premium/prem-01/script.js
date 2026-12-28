(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  const { couple, event, schedule, media } = cfg;
  const coupleDisplay = couple.bride + " & " + couple.groom;

  const SEEDED_WISHES = [
    {
      name: "Lady Clara Bennett",
      wish: "May your marriage be filled with quiet mornings, endless laughter, and a love that deepens with every passing season."
    },
    {
      name: "Julian & Margot",
      wish: "Watching the two of you together is pure magic. We cannot wait to raise a glass under the chandeliers!"
    },
    {
      name: "Dr. Evelyn Harper",
      wish: "Wishing you both a lifetime of grand adventures, warm candlelight, and unwavering grace side by side."
    }
  ];

  const STORAGE_KEY = "acuriqs_prem01_wishes_v1";

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /**
   * 1. Populate all template fields dynamically from config.js
   */
  function initConfig() {
    document.title = coupleDisplay + " — " + event.displayDate;

    document.getElementById("cover-initials").textContent = couple.initials;
    document.getElementById("cover-names").textContent = coupleDisplay;

    document.getElementById("hero-tagline").textContent = couple.tagline || "Together With Their Families";
    document.getElementById("hero-names").textContent = coupleDisplay;

    document.getElementById("scratch-reveal-date").textContent = event.displayDate;
    document.getElementById("scratch-reveal-meta").textContent =
      event.time + " • " + (event.city || event.venueName);

    document.getElementById("invite-message").textContent = couple.parentsText;
    document.getElementById("invite-names").textContent = coupleDisplay;
    document.getElementById("bride-parents").textContent = couple.brideParents || "";
    document.getElementById("groom-parents").textContent = couple.groomParents || "";
    if (couple.quote) {
      document.getElementById("invite-quote").textContent = "“" + couple.quote + "”";
    }
    document.getElementById("wax-seal-initials").textContent = (couple.initials || "A&S").replace(/\s+/g, "");

    document.getElementById("venue-name").textContent = event.venueName;
    document.getElementById("venue-address").textContent = event.address || event.city;
    document.getElementById("venue-time").textContent = event.time;
    document.getElementById("directions-btn").href = event.mapLink || "#";

    if (event.venueImage) {
      const venueImg = document.getElementById("venue-img");
      venueImg.src = event.venueImage;
      venueImg.alt = event.venueName;
    }

    document.getElementById("wishes-subtitle").textContent =
      "Share a heartfelt blessing, favorite memory, or toast for " + coupleDisplay + ".";
    document.getElementById("footer-names").textContent = coupleDisplay;
    document.getElementById("footer-meta").textContent = event.displayDate + " • " + event.venueName;

    // Auto-compute Save the Date calendar from event.date
    const eventDateObj = new Date(event.date);
    if (!Number.isNaN(eventDateObj.getTime())) {
      const monthName = eventDateObj.toLocaleDateString("en-US", { month: "long" });
      const year = eventDateObj.getFullYear();
      const monthIndex = eventDateObj.getMonth();
      const highlightDay = eventDateObj.getDate();

      const firstDayJs = new Date(year, monthIndex, 1).getDay(); // 0 = Sun ... 6 = Sat
      const startDayOffset = (firstDayJs + 6) % 7; // 0 = Mon ... 6 = Sun
      const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

      document.getElementById("cal-month").textContent = monthName;
      document.getElementById("cal-year").textContent = String(year);

      const calGrid = document.getElementById("calendar-grid");
      calGrid.innerHTML = "";
      for (let i = 0; i < startDayOffset; i++) {
        calGrid.appendChild(document.createElement("div"));
      }
      for (let day = 1; day <= daysInMonth; day++) {
        const cell = document.createElement("div");
        cell.className = "relative flex items-center justify-center h-9 w-9 mx-auto rounded-full";
        if (day === highlightDay) {
          cell.innerHTML =
            '<span class="absolute inset-0 rounded-full border-2 border-champagne-dark bg-burgundy/10 animate-ring"></span>' +
            '<span class="relative z-10 font-semibold text-burgundy">' +
            day +
            "</span>";
        } else {
          cell.textContent = String(day);
        }
        calGrid.appendChild(cell);
      }
    }

    // Build Order of Events cards
    const eventsGrid = document.getElementById("events-grid");
    eventsGrid.innerHTML = (schedule || [])
      .map(function (ev) {
        return (
          '<article class="rounded-2xl border border-champagne/25 bg-gradient-to-b from-burgundy-deep/60 to-obsidian p-7 text-center shadow-xl hover:border-champagne/55 transition-colors duration-300">' +
          '<p class="text-[11px] uppercase tracking-[0.26em] text-champagne mb-2">' +
          escapeHtml(ev.date || event.displayDate) +
          "</p>" +
          '<h4 class="font-script text-3xl sm:text-4xl text-ivory mb-3">' +
          escapeHtml(ev.title) +
          "</h4>" +
          '<div class="w-10 h-px bg-champagne/35 mx-auto mb-4"></div>' +
          '<p class="text-lg font-medium text-champagne-light mb-1">' +
          escapeHtml(ev.time) +
          "</p>" +
          '<p class="text-sm text-ivory/75 mb-3">' +
          escapeHtml(ev.place) +
          "</p>" +
          (ev.dressCode
            ? '<span class="inline-block px-3.5 py-1 rounded-full border border-champagne/25 text-[10px] uppercase tracking-[0.2em] text-champagne/85">' +
              escapeHtml(ev.dressCode) +
              "</span>"
            : "") +
          "</article>"
        );
      })
      .join("");
  }

  /**
   * 2. Cover -> 3D Video + Synced Audio -> Curtain Reveal
   */
  const coverOverlay = document.getElementById("cover-overlay");
  const openInvitationBtn = document.getElementById("open-invitation-btn");
  const floatingNav = document.getElementById("floating-nav");
  const heroVideo = document.getElementById("hero-video");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const replayBtn = document.getElementById("replay-btn");

  let isVideoReady = false;
  let bgAudio = null;
  let isAudioPlaying = false;
  const videoSpeed = (media && typeof media.videoSpeed === "number") ? media.videoSpeed : 0.5;

  function applySlowMotion() {
    if (!heroVideo) return;
    heroVideo.defaultPlaybackRate = videoSpeed;
    heroVideo.playbackRate = videoSpeed;
  }

  if (media && media.introVideo) {
    function markVideoReady() {
      isVideoReady = true;
      heroVideo.classList.add("is-ready");
      applySlowMotion();
    }

    heroVideo.addEventListener("loadedmetadata", applySlowMotion);
    heroVideo.addEventListener("loadeddata", markVideoReady);
    heroVideo.addEventListener("canplay", markVideoReady);
    heroVideo.addEventListener("playing", markVideoReady);
    heroVideo.addEventListener("error", function () {
      isVideoReady = false;
      heroVideo.classList.remove("is-ready");
    });

    heroVideo.src = media.introVideo;
    applySlowMotion();
    if (heroVideo.readyState >= 2) {
      markVideoReady();
    }
  }

  if (media && media.bgMusic) {
    bgAudio = new Audio(media.bgMusic);
    bgAudio.loop = true;
    bgAudio.preload = "auto";
    musicToggleBtn.classList.remove("hidden");

    musicToggleBtn.addEventListener("click", function () {
      if (!bgAudio) return;
      if (isAudioPlaying) {
        bgAudio.pause();
        isAudioPlaying = false;
        musicToggleBtn.textContent = "Sound: Off";
      } else {
        bgAudio
          .play()
          .then(function () {
            isAudioPlaying = true;
            musicToggleBtn.textContent = "Sound: On";
          })
          .catch(function () {});
      }
    });
  }

  let curtainOpenTimer = null;
  let heroContentTimer = null;

  function playCurtainReveal() {
    const hero = document.getElementById("hero");
    const heroContent = document.getElementById("hero-content");

    if (curtainOpenTimer) clearTimeout(curtainOpenTimer);
    if (heroContentTimer) clearTimeout(heroContentTimer);

    hero.classList.remove("curtains-open");
    heroContent.classList.add("opacity-0", "translate-y-4");

    // Force reflow so Replay smoothly resets curtains before slow-motion opening
    void hero.offsetWidth;

    curtainOpenTimer = setTimeout(function () {
      hero.classList.add("curtains-open");
    }, 100);

    heroContentTimer = setTimeout(function () {
      heroContent.classList.remove("opacity-0", "translate-y-4");
    }, 850);
  }

  openInvitationBtn.addEventListener("click", function () {
    // Trigger 3D hero video (slow motion) & optional background audio inside the user tap gesture
    if (heroVideo && heroVideo.src) {
      heroVideo.currentTime = 0;
      applySlowMotion();
      heroVideo.muted = Boolean(bgAudio);
      const p = heroVideo.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          heroVideo.muted = true;
          applySlowMotion();
          heroVideo.play().catch(function () {});
        });
      }
    }

    if (bgAudio) {
      bgAudio
        .play()
        .then(function () {
          isAudioPlaying = true;
          musicToggleBtn.textContent = "Sound: On";
        })
        .catch(function () {
          isAudioPlaying = false;
          musicToggleBtn.textContent = "Sound: Off";
        });
    }

    coverOverlay.classList.add("is-hidden");
    document.body.classList.remove("cover-locked");
    floatingNav.classList.remove("opacity-0", "pointer-events-none");
    playCurtainReveal();
  });

  replayBtn.addEventListener("click", function () {
    if (heroVideo && isVideoReady) {
      heroVideo.currentTime = 0;
      applySlowMotion();
      heroVideo.play().catch(function () {});
    }
    playCurtainReveal();
  });

  /**
   * 3. Real-Time 3D Rotating Couple & Golden Dust Canvas
   * Renders a 3D rotating golden couple sculpture when couple-dance.mp4 is not yet supplied,
   * and keeps floating golden bokeh particles active when the 3D MP4 video is playing.
   */
  function init3DStageCanvas() {
    const canvas = document.getElementById("sparkle-canvas");
    const ctx = canvas.getContext("2d");
    const particles = [];
    const particleCount = 65;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.2 + 0.6,
        speedY: Math.random() * 0.45 + 0.12,
        speedX: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.7 + 0.2,
        pulse: Math.random() * Math.PI * 2
      });
    }

    // Build 3D lathe points for a slow-motion waltzing couple sculpture
    const coupleNodes = [];
    // Flowing 3D gown skirt rings
    for (let ring = 0; ring <= 14; ring++) {
      const t = ring / 14;
      const y = 30 + t * 92;
      const radius = 14 + Math.pow(t, 1.18) * 52;
      const count = 16;
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2;
        const ripple = Math.sin(theta * 5 + t * 4) * (3 * t);
        coupleNodes.push({
          x: -14 + Math.cos(theta) * (radius + ripple),
          y: y,
          z: Math.sin(theta) * (radius + ripple),
          r: 2.2 - t * 0.5,
          color: t > 0.6 ? [216, 194, 157] : [246, 241, 234]
        });
      }
    }
    // Bride torso + head
    for (let y = -18; y <= 28; y += 6) {
      const rad = y < -4 ? 8 : 11;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        coupleNodes.push({
          x: -14 + Math.cos(a) * rad,
          y: y,
          z: Math.sin(a) * rad,
          r: 2.0,
          color: [246, 241, 234]
        });
      }
    }
    // Groom figure beside bride in waltz embrace
    for (let y = -30; y <= 120; y += 7) {
      const rad = y < -14 ? 9 : y < 35 ? 14 : 11;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        coupleNodes.push({
          x: 18 + Math.cos(a) * rad,
          y: y,
          z: Math.sin(a) * rad,
          r: 2.1,
          color: y < -14 ? [232, 213, 181] : [216, 194, 157]
        });
      }
    }
    // Orbiting 3D waltz rings around the couple
    for (let i = 0; i < 42; i++) {
      const a = (i / 42) * Math.PI * 2;
      coupleNodes.push({
        x: Math.cos(a) * 86,
        y: 95 + Math.sin(a * 2) * 8,
        z: Math.sin(a) * 86,
        r: 1.8,
        color: [232, 213, 181]
      });
    }

    let rotY = 0;

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw real-time 3D rotating couple fallback only when MP4 video isn't loaded
      if (!isVideoReady) {
        rotY += 0.0085;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const centerX = canvas.width / 2;
        const centerY = canvas.height * 0.66;
        const scale = Math.min(canvas.width / 420, 1.25);
        const fov = 360;

        const projected = [];
        for (const node of coupleNodes) {
          const rx = node.x * cosY - node.z * sinY;
          const rz = node.x * sinY + node.z * cosY;
          const persp = fov / (fov + rz + 140);
          projected.push({
            px: centerX + rx * persp * scale,
            py: centerY + node.y * persp * scale,
            z: rz,
            size: Math.max(0.9, node.r * persp * scale),
            alpha: Math.max(0.22, Math.min(0.95, (140 - rz) / 220)),
            color: node.color
          });
        }

        projected.sort(function (a, b) {
          return b.z - a.z;
        });

        for (const pt of projected) {
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, pt.size, 0, Math.PI * 2);
          ctx.fillStyle =
            "rgba(" + pt.color[0] + "," + pt.color[1] + "," + pt.color[2] + "," + pt.alpha.toFixed(2) + ")";
          ctx.fill();
        }
      }

      // Floating golden dust bokeh particles
      for (const p of particles) {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.pulse += 0.025;
        const currentAlpha = Math.max(0.1, p.alpha + Math.sin(p.pulse) * 0.25);

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(232, 213, 181, " + currentAlpha.toFixed(2) + ")";
        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  /**
   * 3b. Interactive Red Flowers Shake-to-Reveal Date Card
   */
  function initFlowerReveal() {
    const cardFrame = document.getElementById("flower-card-frame");
    const wrapper = document.getElementById("flower-wrapper");
    const canvas = document.getElementById("flower-canvas");
    const underlay = document.getElementById("flower-underlay");
    const promptBadge = document.getElementById("flower-prompt");
    const shakeBtn = document.getElementById("shake-flowers-btn");
    const resetBtn = document.getElementById("reset-flowers-btn");
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d");
    const crimsonPalette = [
      "#7a0d1b",
      "#991224",
      "#b5192e",
      "#c9233a",
      "#630914",
      "#8a1020",
      "#d42f46"
    ];

    let width = 340;
    let height = 176;
    let dpr = 1;
    let blooms = [];
    let isRevealed = false;
    let isAnimating = false;
    let rafId = null;
    let time = 0;

    function buildFlowerBed() {
      const rect = wrapper.getBoundingClientRect();
      width = Math.max(rect.width, 280);
      height = Math.max(rect.height, 176);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      blooms = [];

      // Dense grid + organic jitter so red flowers & petals completely cover the date
      const cols = 10;
      const rows = 5;
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = (c / cols) * width + (Math.random() - 0.5) * 26;
          const y = (r / rows) * height + (Math.random() - 0.5) * 22;
          const isRose = (r + c) % 2 === 0 || Math.random() > 0.45;
          blooms.push({
            x: x,
            y: y,
            vx: 0,
            vy: 0,
            rot: Math.random() * Math.PI * 2,
            vrot: 0,
            size: isRose ? 26 + Math.random() * 14 : 18 + Math.random() * 12,
            kind: isRose ? "rose" : "petal",
            color: crimsonPalette[Math.floor(Math.random() * crimsonPalette.length)],
            accent: crimsonPalette[Math.floor(Math.random() * crimsonPalette.length)],
            phase: Math.random() * Math.PI * 2,
            alpha: 1,
            scattered: false
          });
        }
      }

      // Extra lush top-layer petals to ensure zero gaps over text
      for (let i = 0; i < 42; i++) {
        blooms.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0,
          vy: 0,
          rot: Math.random() * Math.PI * 2,
          vrot: 0,
          size: 16 + Math.random() * 14,
          kind: i % 5 === 0 ? "leaf" : "petal",
          color: i % 5 === 0 ? "#2e4729" : crimsonPalette[Math.floor(Math.random() * crimsonPalette.length)],
          accent: "#e8d5b5",
          phase: Math.random() * Math.PI * 2,
          alpha: 1,
          scattered: false
        });
      }
    }

    function drawPetal(item, swayX, swayY) {
      ctx.save();
      ctx.translate(item.x + swayX, item.y + swayY);
      ctx.rotate(item.rot);
      ctx.globalAlpha = item.alpha;

      ctx.beginPath();
      const s = item.size;
      ctx.moveTo(0, -s * 0.6);
      ctx.bezierCurveTo(s * 0.75, -s * 0.45, s * 0.8, s * 0.5, 0, s * 0.75);
      ctx.bezierCurveTo(-s * 0.8, s * 0.5, -s * 0.75, -s * 0.45, 0, -s * 0.6);
      ctx.fillStyle = item.color;
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 220, 220, 0.16)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }

    function drawRose(item, swayX, swayY) {
      ctx.save();
      ctx.translate(item.x + swayX, item.y + swayY);
      ctx.rotate(item.rot);
      ctx.globalAlpha = item.alpha;

      const s = item.size;
      // Outer ring of 5 lush rose petals
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i / 5) * Math.PI * 2);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.34, s * 0.36, s * 0.44, 0, 0, Math.PI * 2);
        ctx.fillStyle = item.color;
        ctx.fill();
        ctx.strokeStyle = "rgba(40, 4, 10, 0.35)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }

      // Inner curled petals
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate((i / 4) * Math.PI * 2 + 0.4);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.18, s * 0.22, s * 0.28, 0, 0, Math.PI * 2);
        ctx.fillStyle = item.accent;
        ctx.fill();
        ctx.restore();
      }

      // Deep velvety center + subtle gold stamen spark
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.14, 0, Math.PI * 2);
      ctx.fillStyle = "#3f060e";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, s * 0.05, 0, Math.PI * 2);
      ctx.fillStyle = "#e8d5b5";
      ctx.fill();

      ctx.restore();
    }

    function drawLeaf(item, swayX, swayY) {
      ctx.save();
      ctx.translate(item.x + swayX, item.y + swayY);
      ctx.rotate(item.rot);
      ctx.globalAlpha = item.alpha * 0.85;
      const s = item.size;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.65);
      ctx.quadraticCurveTo(s * 0.5, 0, 0, s * 0.65);
      ctx.quadraticCurveTo(-s * 0.5, 0, 0, -s * 0.65);
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.restore();
    }

    function renderFrame() {
      time += 0.03;
      ctx.clearRect(0, 0, width, height);

      // Soft crimson backdrop veil while unrevealed so no text shows through tiny gaps
      let scatteredCount = 0;
      for (const b of blooms) {
        if (b.scattered) scatteredCount++;
      }
      const scatterRatio = blooms.length ? scatteredCount / blooms.length : 1;
      if (scatterRatio < 0.72) {
        ctx.fillStyle = "rgba(74, 8, 18, " + (1 - scatterRatio / 0.72).toFixed(2) + ")";
        ctx.fillRect(0, 0, width, height);
      }

      let anyMoving = false;
      for (const b of blooms) {
        if (b.scattered) {
          b.x += b.vx;
          b.y += b.vy;
          b.vy += 0.16; // gentle gravity
          b.vx *= 0.99;
          b.rot += b.vrot;
          b.alpha -= 0.015;
          if (b.alpha > 0.02) anyMoving = true;
        }

        if (b.alpha <= 0.02) continue;
        const swayX = b.scattered ? 0 : Math.sin(time + b.phase) * 1.4;
        const swayY = b.scattered ? 0 : Math.cos(time * 0.9 + b.phase) * 1.1;

        if (b.kind === "rose") {
          drawRose(b, swayX, swayY);
        } else if (b.kind === "leaf") {
          drawLeaf(b, swayX, swayY);
        } else {
          drawPetal(b, swayX, swayY);
        }
      }

      if (!isRevealed && scatterRatio >= 0.62) {
        completeReveal();
      }

      if (!isRevealed || anyMoving) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        isAnimating = false;
        canvas.classList.add("is-cleared");
      }
    }

    function ensureAnimating() {
      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function completeReveal() {
      if (isRevealed) return;
      isRevealed = true;
      promptBadge.classList.add("is-hidden");
      underlay.classList.add("is-revealed");
      shakeBtn.classList.add("hidden");
      resetBtn.classList.remove("hidden");

      // Scatter any remaining flowers gracefully
      for (const b of blooms) {
        if (!b.scattered) {
          b.scattered = true;
          const angle = Math.atan2(b.y - height / 2, b.x - width / 2) + (Math.random() - 0.5) * 0.8;
          const speed = 2.6 + Math.random() * 4.5;
          b.vx = Math.cos(angle) * speed;
          b.vy = Math.sin(angle) * speed - 2.2;
          b.vrot = (Math.random() - 0.5) * 0.18;
        }
      }
      ensureAnimating();
    }

    function triggerShakeReveal() {
      if (isRevealed) return;
      cardFrame.classList.remove("is-shaking");
      void cardFrame.offsetWidth;
      cardFrame.classList.add("is-shaking");
      promptBadge.classList.add("is-hidden");

      for (const b of blooms) {
        b.scattered = true;
        const angle = Math.atan2(b.y - height / 2, b.x - width / 2) + (Math.random() - 0.5) * 1.1;
        const speed = 3 + Math.random() * 5.5;
        b.vx = Math.cos(angle) * speed;
        b.vy = Math.sin(angle) * speed - 2.8;
        b.vrot = (Math.random() - 0.5) * 0.22;
      }

      isRevealed = true;
      underlay.classList.add("is-revealed");
      shakeBtn.classList.add("hidden");
      resetBtn.classList.remove("hidden");
      ensureAnimating();
    }

    function resetFlowers() {
      if (rafId) cancelAnimationFrame(rafId);
      isAnimating = false;
      isRevealed = false;
      canvas.classList.remove("is-cleared");
      underlay.classList.remove("is-revealed");
      promptBadge.classList.remove("is-hidden");
      resetBtn.classList.add("hidden");
      shakeBtn.classList.remove("hidden");
      buildFlowerBed();
      ensureAnimating();
    }

    // Swipe / pointer scatter across the flowers
    let isPointerDown = false;
    function scatterNear(clientX, clientY, boost) {
      if (isRevealed) return;
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      let hit = false;

      for (const b of blooms) {
        if (b.scattered) continue;
        const dx = b.x - px;
        const dy = b.y - py;
        const dist = Math.hypot(dx, dy);
        if (dist < 58) {
          b.scattered = true;
          hit = true;
          const nx = dist > 1 ? dx / dist : Math.random() - 0.5;
          const ny = dist > 1 ? dy / dist : -1;
          const speed = (2.5 + Math.random() * 3.5) * (boost || 1);
          b.vx = nx * speed + (Math.random() - 0.5) * 2;
          b.vy = ny * speed - 1.8;
          b.vrot = (Math.random() - 0.5) * 0.2;
        }
      }

      if (hit) {
        promptBadge.classList.add("is-hidden");
        ensureAnimating();
      }
    }

    canvas.addEventListener("pointerdown", function (e) {
      isPointerDown = true;
      scatterNear(e.clientX, e.clientY, 1.25);
    });

    canvas.addEventListener("pointermove", function (e) {
      if (isPointerDown || e.pointerType === "mouse") {
        scatterNear(e.clientX, e.clientY, 1);
      }
    });

    window.addEventListener("pointerup", function () {
      isPointerDown = false;
    });

    // Real mobile accelerometer shake detection
    let lastAccel = null;
    let lastShakeTime = 0;

    function handleMotion(e) {
      if (isRevealed) return;
      const acc = e.accelerationIncludingGravity || e.acceleration;
      if (!acc || acc.x === null) return;

      if (lastAccel) {
        const delta =
          Math.abs(acc.x - lastAccel.x) +
          Math.abs(acc.y - lastAccel.y) +
          Math.abs(acc.z - lastAccel.z);

        const now = Date.now();
        if (delta > 16 && now - lastShakeTime > 500) {
          lastShakeTime = now;
          triggerShakeReveal();
        }
      }
      lastAccel = { x: acc.x, y: acc.y, z: acc.z };
    }

    if ("DeviceMotionEvent" in window) {
      window.addEventListener("devicemotion", handleMotion, { passive: true });
    }

    shakeBtn.addEventListener("click", function () {
      if (
        typeof DeviceMotionEvent !== "undefined" &&
        typeof DeviceMotionEvent.requestPermission === "function"
      ) {
        DeviceMotionEvent.requestPermission().catch(function () {});
      }
      triggerShakeReveal();
    });

    resetBtn.addEventListener("click", resetFlowers);

    buildFlowerBed();
    ensureAnimating();

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(function () {
        if (!isRevealed) {
          buildFlowerBed();
        }
      });
      ro.observe(wrapper);
    }
  }

  /**
   * 4. Live Countdown Timer to Wedding Event
   */
  function initCountdown() {
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    const gridEl = document.getElementById("countdown-grid");
    const statusEl = document.getElementById("countdown-status");
    const targetMs = new Date(event.date).getTime();

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function update() {
      if (Number.isNaN(targetMs)) return;
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        gridEl.classList.add("hidden");
        statusEl.classList.remove("hidden");
        statusEl.textContent = "The Wedding Celebration Has Begun!";
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      const nextSecs = pad(totalSec % 60);
      daysEl.textContent = pad(Math.floor(totalSec / 86400));
      hoursEl.textContent = pad(Math.floor((totalSec % 86400) / 3600));
      minsEl.textContent = pad(Math.floor((totalSec % 3600) / 60));

      if (secsEl.textContent !== nextSecs) {
        secsEl.textContent = nextSecs;
        secsEl.classList.remove("tick-pulse");
        void secsEl.offsetWidth;
        secsEl.classList.add("tick-pulse");
      }
    }

    update();
    setInterval(update, 1000);
  }

  /**
   * 5. Guestbook Wishes (localStorage + Live Rendering)
   */
  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [...SEEDED_WISHES];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : [...SEEDED_WISHES];
    } catch (_) {
      return [...SEEDED_WISHES];
    }
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch (_) {}
  }

  function renderWishes() {
    const list = document.getElementById("wishes-list");
    const wishes = loadWishes();
    list.innerHTML = wishes
      .map(function (item) {
        return (
          '<article class="bg-ivory bg-parchment text-obsidian rounded-xl p-6 border border-champagne/40 shadow-lg flex flex-col justify-between" style="background-color: #f6f1ea; color: #0f0b0d;">' +
          '<p class="italic text-lg text-obsidian/85 leading-relaxed mb-4">&ldquo;' +
          escapeHtml(item.wish) +
          "&rdquo;</p>" +
          '<div class="flex items-center justify-between border-t border-champagne/35 pt-3">' +
          '<span class="font-medium text-burgundy tracking-wide">' +
          escapeHtml(item.name) +
          "</span>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function initWishForm() {
    const form = document.getElementById("wish-form");
    const toast = document.getElementById("wish-toast");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("guest-name").value.trim();
      const wish = document.getElementById("guest-wish").value.trim();
      if (!name || !wish) return;

      const wishes = loadWishes();
      wishes.unshift({ name: name, wish: wish });
      saveWishes(wishes);
      renderWishes();

      form.reset();
      toast.classList.remove("hidden");
      setTimeout(function () {
        toast.classList.add("hidden");
      }, 4500);
    });
  }

  /**
   * 6. Scroll Reveal Observer
   */
  function initScrollReveal() {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.04 }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  }

  // Boot
  initConfig();
  init3DStageCanvas();
  initFlowerReveal();
  initCountdown();
  renderWishes();
  initWishForm();
  initScrollReveal();
})();
