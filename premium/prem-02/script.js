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

  // 12. Scroll Reveal Observer
  function initScrollReveal() {
    const sections = document.querySelectorAll(".reveal-section");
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
        { threshold: 0.08 }
      );
      sections.forEach(function (sec) {
        obs.observe(sec);
      });
    } else {
      sections.forEach(function (sec) {
        sec.classList.add("is-visible");
      });
    }
  }

  initPetalCanvas();
  initMomentsCarousel();
  initWishes();
  initCountdown();
  initScrollReveal();
})();
