(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  const { couple, event, schedule, dressCode, moments, media } = cfg;
  const groom = (couple && couple.groom) || "Bheem";
  const bride = (couple && couple.bride) || "Indumathi";
  const coupleDisplay = groom + " & " + bride;

  // 1. Populate Cover & Hero
  document.title = coupleDisplay + " — Wedding Invitation";
  document.getElementById("coverGroom").textContent = groom;
  document.getElementById("coverBride").textContent = bride;
  document.getElementById("coverEventLabel").textContent =
    (couple && couple.eventLabel) || "Wedding Celebration";
  document.getElementById("coverDate").textContent = (event && event.displayDate) || "";

  if (couple && couple.groomPhoto) {
    document.getElementById("groomPortraitWrap").innerHTML =
      '<img src="' + couple.groomPhoto + '" alt="' + groom + '" />';
  }
  if (couple && couple.bridePhoto) {
    document.getElementById("bridePortraitWrap").innerHTML =
      '<img src="' + couple.bridePhoto + '" alt="' + bride + '" />';
  }
  if (couple && couple.groomPhoto && couple.bridePhoto) {
    const dualHtml =
      '<div class="couple-dual-portraits">' +
      '<img src="' + couple.groomPhoto + '" alt="' + groom + '" />' +
      '<img src="' + couple.bridePhoto + '" alt="' + bride + '" />' +
      "</div>";
    document.getElementById("momentsArt").innerHTML = dualHtml;
    document.getElementById("polaroidArt").innerHTML = dualHtml;
  }

  const bismillahEl = document.getElementById("bismillahText");
  if (couple && couple.bismillah) {
    bismillahEl.textContent = couple.bismillah;
    bismillahEl.hidden = false;
  } else {
    bismillahEl.hidden = true;
  }
  document.getElementById("inviteLead").textContent = (couple && couple.inviteLead) || "";
  document.getElementById("inviteSub").textContent = (couple && couple.inviteSub) || "";
  document.getElementById("heroGroom").textContent = groom;
  document.getElementById("heroBride").textContent = bride;
  document.getElementById("coupleTagline").textContent = (couple && couple.tagline) || "";

  // 2. Save the Date & Verses
  document.getElementById("dayNumber").textContent = (event && event.dayNumber) || "24";
  document.getElementById("monthYearLine").textContent = (event && event.monthYear) || "";
  document.getElementById("atTimeLine").textContent = event && event.time ? "At " + event.time : "";
  const verseArEl = document.getElementById("verseArabic");
  if (couple && couple.verseArabic) {
    verseArEl.textContent = couple.verseArabic;
    verseArEl.hidden = false;
  } else {
    verseArEl.hidden = true;
  }
  document.getElementById("verseTranslation").textContent = (couple && couple.verseTranslation) || "";

  // 3. Families
  const gf = (couple && couple.groomFamily) || {};
  const bf = (couple && couple.brideFamily) || {};
  document.getElementById("groomParents").textContent = gf.parents || "";
  document.getElementById("groomResidence").textContent = gf.residence || "";
  document.getElementById("groomSiblings").textContent = gf.siblings || "";
  document.getElementById("groomGrandparents").textContent = gf.grandparents || "";
  document.getElementById("brideParents").textContent = bf.parents || "";
  document.getElementById("brideResidence").textContent = bf.residence || "";
  document.getElementById("brideSiblings").textContent = bf.siblings || "";
  document.getElementById("brideGrandparents").textContent = bf.grandparents || "";

  // 4. When & Where Cards
  const scheduleStack = document.getElementById("scheduleStack");
  scheduleStack.innerHTML = "";
  (schedule || []).forEach(function (item) {
    const group = document.createElement("div");
    group.innerHTML =
      '<p class="event-heading-label">' +
      (item.title || "CELEBRATION") +
      "</p>" +
      '<div class="emerald-glass-card">' +
      '<p class="event-line">Date : ' +
      (item.displayDate || (event && event.longDate) || "") +
      "</p>" +
      '<p class="event-line">Time : ' +
      (item.time || "") +
      "</p>" +
      '<div class="gold-flourish" aria-hidden="true"><span></span></div>' +
      '<p class="event-venue-city">Venue</p>' +
      '<p class="event-venue-name">' +
      (item.place || "") +
      "</p>" +
      '<p class="event-venue-city">' +
      (item.city || "") +
      "</p>" +
      '<a class="sage-pill-btn" href="' +
      (item.mapLink || (event && event.mapLink) || "#") +
      '" target="_blank" rel="noopener noreferrer">View on map</a>' +
      "</div>";
    scheduleStack.appendChild(group);
  });

  // 5. Dress Code
  if (dressCode) {
    document.getElementById("dressEventLabel").textContent = dressCode.eventLabel || "NIKAH";
    document.getElementById("dressNote").textContent = dressCode.note || "";
    const menWrap = document.getElementById("menSwatches");
    const womenWrap = document.getElementById("womenSwatches");
    (dressCode.menColors || []).forEach(function (hex) {
      const dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.background = hex;
      menWrap.appendChild(dot);
    });
    (dressCode.womenColors || []).forEach(function (hex) {
      const dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.background = hex;
      womenWrap.appendChild(dot);
    });
  }

  // 6. Story & Closing Marquee
  document.getElementById("storyText").textContent = (couple && couple.storyText) || "";
  document.getElementById("closingGroom").textContent = groom;
  document.getElementById("closingBride").textContent = bride;

  const marqueeTrack = document.getElementById("marqueeTrack");
  const marqueeItem = groom + " ♥ " + bride;
  let ribbonHtml = "";
  for (let i = 0; i < 12; i++) {
    ribbonHtml += "<span>" + marqueeItem + "</span>";
  }
  marqueeTrack.innerHTML = ribbonHtml;

  // 7. Cover Open & Audio Sync
  const coverOverlay = document.getElementById("coverOverlay");
  const openInviteBtn = document.getElementById("openInviteBtn");
  const replayBtn = document.getElementById("replayBtn");
  const pondShell = document.getElementById("pondShell");
  const musicToggle = document.getElementById("musicToggle");
  const bgAudio = document.getElementById("bgAudioEl");

  let isAudioPlaying = false;
  if (media && media.bgMusic && bgAudio) {
    bgAudio.src = media.bgMusic;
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

  function enterInvitation() {
    if (media && media.bgMusic && bgAudio && !isAudioPlaying) {
      bgAudio
        .play()
        .then(function () {
          isAudioPlaying = true;
          musicToggle.setAttribute("aria-pressed", "true");
        })
        .catch(function () {});
    }
    coverOverlay.classList.add("is-hidden");
    coverOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    pondShell.classList.add("is-entered");
  }

  openInviteBtn.addEventListener("click", enterInvitation);
  replayBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.classList.add("is-locked");
    pondShell.classList.remove("is-entered");
    coverOverlay.classList.remove("is-hidden");
    coverOverlay.setAttribute("aria-hidden", "false");
    openInviteBtn.focus();
  });

  // 8. Floating Lotus Petals & Golden Fireflies Canvas
  function initPetalCanvas() {
    const canvas = document.getElementById("petal-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const particles = [];

    function resize() {
      canvas.width = Math.min(window.innerWidth, 440);
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < 28; i++) {
      const isPetal = i % 3 === 0;
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: isPetal ? 0.35 + Math.random() * 0.45 : -(0.2 + Math.random() * 0.3),
        size: isPetal ? 4 + Math.random() * 3 : 1.5 + Math.random() * 1.6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.02,
        isPetal: isPetal,
        alpha: 0.35 + Math.random() * 0.55
      });
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > canvas.height + 10) p.y = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.x < -10) p.x = canvas.width + 10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        if (p.isPetal) {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.45, p.size, 0, 0, Math.PI * 2);
          ctx.fillStyle = "#f7f1df";
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = "#e9d69c";
          ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(loop);
    }
    loop();
  }

  // 9. Moments Carousel
  function initMomentsCarousel() {
    const slides = Array.isArray(moments) && moments.length ? moments : [{ label: "Moments", caption: coupleDisplay }];
    const labelEl = document.getElementById("momentLabel");
    const captionEl = document.getElementById("momentCaption");
    const dotsWrap = document.getElementById("momentsDots");
    let current = 0;

    function showSlide(idx) {
      current = idx;
      labelEl.textContent = slides[idx].label || "";
      captionEl.textContent = slides[idx].caption || "";
      dotsWrap.querySelectorAll(".carousel-dot").forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === idx);
        dot.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
    }

    dotsWrap.innerHTML = "";
    slides.forEach(function (_, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "carousel-dot";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", "Moment " + (idx + 1));
      btn.addEventListener("click", function () {
        showSlide(idx);
      });
      dotsWrap.appendChild(btn);
    });

    showSlide(0);
    setInterval(function () {
      showSlide((current + 1) % slides.length);
    }, 3600);
  }

  // 10. Wishes Guestbook
  function initWishes() {
    const STORAGE_KEY = "acuriqs_prem02_wishes_v1";
    const toggleBtn = document.getElementById("toggleWishFormBtn");
    const form = document.getElementById("wishForm");
    const emptyBox = document.getElementById("wishesEmptyBox");
    const list = document.getElementById("wishesList");

    function load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (_) {
        return [];
      }
    }

    function render() {
      const items = load();
      emptyBox.hidden = items.length > 0;
      list.innerHTML = "";
      items.forEach(function (w) {
        const card = document.createElement("article");
        card.className = "wish-item";
        const p = document.createElement("p");
        p.textContent = "“" + w.message + "”";
        const span = document.createElement("span");
        span.textContent = "— " + w.name;
        card.appendChild(p);
        card.appendChild(span);
        list.appendChild(card);
      });
    }

    toggleBtn.addEventListener("click", function () {
      form.hidden = !form.hidden;
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("wishNameInput").value.trim();
      const message = document.getElementById("wishMsgInput").value.trim();
      if (!name || !message) return;
      const items = load();
      items.unshift({ name: name, message: message });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch (_) {}
      form.reset();
      form.hidden = true;
      render();
    });

    render();
  }

  // 11. Wooden Boat Countdown
  function initCountdown() {
    const daysEl = document.getElementById("cdDays");
    const hoursEl = document.getElementById("cdHours");
    const minsEl = document.getElementById("cdMinutes");
    const secsEl = document.getElementById("cdSeconds");
    const targetMs = event && event.date ? new Date(event.date).getTime() : NaN;

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function tick() {
      if (Number.isNaN(targetMs)) return;
      const diff = Math.max(0, targetMs - Date.now());
      const s = Math.floor(diff / 1000);
      daysEl.textContent = pad(Math.floor(s / 86400));
      hoursEl.textContent = pad(Math.floor((s % 86400) / 3600));
      minsEl.textContent = pad(Math.floor((s % 3600) / 60));
      secsEl.textContent = pad(s % 60);
    }

    tick();
    setInterval(tick, 1000);
  }

  // 12. Scroll Reveal & Page-to-Page Active Transition Observer
  function initScrollReveal() {
    const pages = document.querySelectorAll(".page-slide");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible", "is-active-page");
            } else {
              entry.target.classList.remove("is-active-page");
            }
          });
        },
        { threshold: 0.32 }
      );
      pages.forEach(function (pg) {
        obs.observe(pg);
      });
    } else {
      pages.forEach(function (pg) {
        pg.classList.add("is-visible", "is-active-page");
      });
    }
  }

  // 13. Click / Tap Anywhere Ivory Blossoms & Gold Sparkles Burst
  function initTapBlossoms() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    function createFlowerSvg(size) {
      return (
        '<svg width="' +
        size +
        '" height="' +
        size +
        '" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<g fill="#fcf8eb">' +
        '<ellipse cx="20" cy="9" rx="5.2" ry="8.2" />' +
        '<ellipse cx="20" cy="9" rx="5.2" ry="8.2" transform="rotate(72 20 20)" />' +
        '<ellipse cx="20" cy="9" rx="5.2" ry="8.2" transform="rotate(144 20 20)" />' +
        '<ellipse cx="20" cy="9" rx="5.2" ry="8.2" transform="rotate(216 20 20)" />' +
        '<ellipse cx="20" cy="9" rx="5.2" ry="8.2" transform="rotate(288 20 20)" />' +
        "</g>" +
        '<circle cx="20" cy="20" r="3.4" fill="#dfc06d" />' +
        "</svg>"
      );
    }

    function createSparkleSvg(size) {
      return (
        '<svg width="' +
        size +
        '" height="' +
        size +
        '" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z" fill="#f3dd9a" />' +
        "</svg>"
      );
    }

    document.addEventListener("pointerdown", function (e) {
      // Ignore buttons, links, and form controls
      if (e.target && e.target.closest("button, a, input, textarea, select, label")) {
        return;
      }

      const layer = document.createElement("div");
      layer.className = "tap-bloom-layer";
      layer.style.left = e.clientX + "px";
      layer.style.top = e.clientY + "px";

      const items = [
        { type: "flower", size: 24, dx: 0, dy: -2, rot: -10, delay: 0, dur: 980 },
        { type: "flower", size: 17, dx: -16, dy: 8, rot: 22, delay: 40, dur: 950 },
        { type: "flower", size: 18, dx: 16, dy: 6, rot: -24, delay: 55, dur: 1020 },
        { type: "flower", size: 14, dx: -2, dy: -24, rot: 16, delay: 75, dur: 980 },
        { type: "flower", size: 11, dx: -15, dy: -12, rot: 35, delay: 90, dur: 900 },
        { type: "sparkle", size: 11, dx: -24, dy: -2, rot: 20, delay: 30, dur: 880 },
        { type: "sparkle", size: 9, dx: 22, dy: -12, rot: -15, delay: 65, dur: 920 },
        { type: "sparkle", size: 8, dx: 10, dy: 20, rot: 28, delay: 95, dur: 940 },
        { type: "sparkle", size: 7, dx: -10, dy: 22, rot: -22, delay: 110, dur: 900 }
      ];

      items.forEach(function (cfgItem) {
        const el = document.createElement("div");
        el.className = "tap-bloom-item";
        el.style.setProperty("--dx", cfgItem.dx + (Math.random() - 0.5) * 8 + "px");
        el.style.setProperty("--dy", cfgItem.dy + (Math.random() - 0.5) * 8 + "px");
        el.style.setProperty("--rot", cfgItem.rot + "deg");
        el.style.setProperty("--delay", cfgItem.delay + "ms");
        el.style.setProperty("--dur", cfgItem.dur + "ms");
        el.innerHTML =
          cfgItem.type === "flower"
            ? createFlowerSvg(cfgItem.size)
            : createSparkleSvg(cfgItem.size);
        layer.appendChild(el);
      });

      document.body.appendChild(layer);
      setTimeout(function () {
        if (layer.parentNode) layer.parentNode.removeChild(layer);
      }, 1250);
    });
  }

  initPetalCanvas();
  initMomentsCarousel();
  initWishes();
  initCountdown();
  initScrollReveal();
  initTapBlossoms();
})();
