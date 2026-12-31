/* Ruby Hour Interactive Engine — dynamically populated from window.INVITATION_CONFIG */
(function () {
  "use strict";

  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  var media = cfg.media || {};

  var bride = couple.bride || "Aurelia";
  var groom = couple.groom || "Sebastian";
  var initials = couple.initials || (bride.charAt(0) + " & " + groom.charAt(0));
  var weddingDateStr = ev.date || "2027-02-14T16:00:00+05:30";
  var weddingAt = new Date(weddingDateStr);
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var opened = false;
  var named = false;

  var $ = function (s) {
    return document.querySelector(s);
  };

  function clamp(v) {
    return Math.max(0, Math.min(1, v));
  }

  function buzz(ms) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (e) {}
  }

  var toastTimer = null;
  function showToast(msg, isErr, ms) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.toggle("err", !!isErr);
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, ms || 3000);
  }

  /* ---------- 1. POPULATE ALL DYNAMIC FIELDS FROM CONFIG.JS ---------- */
  document.title = bride + " & " + groom + " — Wedding Invitation";

  $("#introInitials").textContent = initials;
  $("#envSeal").textContent = initials;
  $("#deskInitials").textContent = initials;
  $("#footMonogram").textContent = initials;

  $("#heroTagline").textContent = couple.tagline || "Together With Their Families";
  $("#heroBride").textContent = bride;
  $("#heroGroom").textContent = groom;

  var dd = String(weddingAt.getDate()).padStart(2, "0");
  var mm = String(weddingAt.getMonth() + 1).padStart(2, "0");
  var yyyy = String(weddingAt.getFullYear());
  $("#heroDateNumeric").textContent = dd + " " + mm + " " + yyyy;
  $("#heroPlace").textContent =
    (ev.venueName || "") + (ev.venueName && ev.city ? ", " : "") + (ev.city || "");

  $("#letterText").textContent = couple.parentsText || "";
  $("#letterSig").textContent = bride + " & " + groom;

  var fullDayLabel = weddingAt.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  $("#dateBanner").textContent = fullDayLabel;
  $("#timeBanner").textContent = ev.time || "";

  $("#cardBrideName").textContent = bride;
  $("#cardBrideParents").textContent = couple.brideParents || "";
  $("#cardGroomName").textContent = groom;
  $("#cardGroomParents").textContent = couple.groomParents || "";
  $("#cardQuote").textContent = couple.quote ? "“" + couple.quote + "”" : "";

  $("#closingBride").textContent = bride;
  $("#closingGroom").textContent = groom;
  $("#wishesSub").textContent = "A blessing for " + bride + " & " + groom;
  $("#footSub").textContent =
    (ev.displayDate || fullDayLabel) + " · " + (ev.venueName || "");

  /* Venue hero & closing stage photo */
  var defaultVenueImg =
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80";
  var venueImgUrl = ev.venueImage || defaultVenueImg;
  var venueImgEl = $("#venueImage");
  venueImgEl.src = venueImgUrl;
  venueImgEl.alt = (ev.venueName || "Wedding venue") + " ballroom";
  var closingSec = $("#closing");
  if (closingSec) {
    closingSec.style.backgroundImage = "url('" + venueImgUrl + "')";
  }

  /* Gallery images (3 editorial cards, overrideable via config.media.gallery) */
  var galleryUrls = Array.isArray(media.gallery) && media.gallery.length >= 3
    ? media.gallery
    : [
        venueImgUrl,
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80"
      ];
  ["gPhoto1", "gPhoto2", "gPhoto3"].forEach(function (id, idx) {
    var img = document.getElementById(id);
    if (img && galleryUrls[idx]) img.src = galleryUrls[idx];
  });

  /* Illuminated schedule timeline */
  var scheduleList = $("#scheduleList");
  scheduleList.textContent = "";
  schedule.forEach(function (item) {
    var li = document.createElement("li");
    var rawTime = String(item.time || "").trim();
    var parts = rawTime.split(/\s+/);
    var tMain = parts[0] || "";
    var tPeriod = parts.slice(1).join(" ") || "";

    var timeEl = document.createElement("time");
    timeEl.textContent = tMain;
    if (tPeriod) {
      var sm = document.createElement("small");
      sm.textContent = tPeriod;
      timeEl.appendChild(sm);
    }

    var tx = document.createElement("div");
    tx.className = "eve__tx";

    var titleB = document.createElement("b");
    titleB.textContent = item.title || "";
    tx.appendChild(titleB);

    if (item.date) {
      var dateEm = document.createElement("em");
      dateEm.textContent = item.date;
      tx.appendChild(dateEm);
    }

    if (item.place) {
      var placeSpan = document.createElement("span");
      placeSpan.textContent = item.place;
      tx.appendChild(placeSpan);
    }

    if (item.dressCode) {
      var dressSm = document.createElement("small");
      dressSm.textContent = item.dressCode;
      tx.appendChild(dressSm);
    }

    li.appendChild(timeEl);
    li.appendChild(tx);
    scheduleList.appendChild(li);
  });

  /* Venues container inside #where */
  var venuesContainer = $("#venuesContainer");
  venuesContainer.textContent = "";
  var primaryVenue = document.createElement("div");
  primaryVenue.className = "venue rv";
  primaryVenue.innerHTML =
    '<p class="v-k"></p><p class="v-name"></p><p class="v-addr"></p>' +
    '<div class="v-acts"><a class="btn btn--gold" target="_blank" rel="noopener">Get directions</a></div>';
  primaryVenue.querySelector(".v-k").textContent =
    (ev.displayDate || fullDayLabel) + (ev.time ? " · " + ev.time : "");
  primaryVenue.querySelector(".v-name").textContent = ev.venueName || "";
  primaryVenue.querySelector(".v-addr").textContent = ev.address || ev.city || "";
  primaryVenue.querySelector("a").href = ev.mapLink || "#";
  venuesContainer.appendChild(primaryVenue);

  /* Google Calendar URL */
  (function () {
    var endAt = new Date(weddingAt.getTime() + 4 * 3600000);
    var fmt = function (d) {
      return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    };
    var title = "Wedding of " + bride + " & " + groom;
    var loc = (ev.venueName || "") + (ev.address ? ", " + ev.address : "");
    var details = (ev.displayDate || "") + " at " + (ev.time || "") + " — " + loc;
    $("#calAdd").href =
      "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
      encodeURIComponent(title) +
      "&dates=" +
      fmt(weddingAt) +
      "/" +
      fmt(endAt) +
      "&location=" +
      encodeURIComponent(loc) +
      "&details=" +
      encodeURIComponent(details);
  })();

  /* ---------- 2. GLITTER CANVAS + SLOW-MOTION VIDEO & VELVET CURTAIN INTRO ---------- */
  var intro = $("#intro");
  var film = $("#film");
  var canvas = $("#glitterCanvas");
  var ctx = canvas ? canvas.getContext("2d") : null;
  var particles = [];
  var glitterFalling = false;
  var glitterDone = false;
  var glitterRaf = 0;

  if (media.introVideo) {
    film.src = media.introVideo;
    film.playbackRate = Number(media.videoSpeed) || 0.5;
    film.addEventListener("loadedmetadata", function () {
      film.playbackRate = Number(media.videoSpeed) || 0.5;
    });
  }

  function resizeCanvas() {
    if (!canvas || !intro) return;
    var rect = canvas.parentElement.getBoundingClientRect();
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    if (!canvas) return;
    var rect = canvas.parentElement.getBoundingClientRect();
    var w = rect.width || 390;
    var h = rect.height || 800;
    particles = [];
    var count = still ? 40 : 170;
    var palette = [
      "rgba(243, 220, 174, ",
      "rgba(217, 180, 124, ",
      "rgba(179, 38, 58, ",
      "rgba(255, 244, 232, ",
      "rgba(143, 20, 38, "
    ];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.35,
        vy: 0.15 + Math.random() * 0.45,
        fallVy: 2.4 + Math.random() * 5.2,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.65,
        color: palette[i % palette.length]
      });
    }
  }

  function renderGlitter() {
    if (!ctx || !canvas || glitterDone) return;
    var rect = canvas.parentElement.getBoundingClientRect();
    var w = rect.width;
    var h = rect.height;
    ctx.clearRect(0, 0, w, h);

    var alive = 0;
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.phase += 0.06;
      if (glitterFalling) {
        p.vy += 0.24;
        p.y += p.fallVy + p.vy;
        p.x += p.vx * 3.5 + Math.sin(p.phase) * 0.9;
        p.alpha *= 0.978;
      } else {
        p.x += p.vx;
        p.y += p.vy * 0.35;
        if (p.y > h) p.y = -4;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
      }

      if (p.alpha > 0.03 && p.y < h + 24) {
        alive++;
        var twinkle = glitterFalling ? p.alpha : p.alpha * (0.5 + 0.5 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + twinkle.toFixed(3) + ")";
        ctx.fill();
      }
    }

    if (glitterFalling && alive === 0) {
      glitterDone = true;
      ctx.clearRect(0, 0, w, h);
      return;
    }
    glitterRaf = requestAnimationFrame(renderGlitter);
  }

  resizeCanvas();
  initParticles();
  if (!still) renderGlitter();
  window.addEventListener("resize", function () {
    if (!glitterFalling) {
      resizeCanvas();
      initParticles();
    }
  });

  /* ---------- 3. BACKGROUND MUSIC ENGINE ---------- */
  var bgmAudio = $("#bgmAudio");
  var bgmBtn = $("#bgmBtn");
  var bgmReady = false;
  var bgmUserPaused = false;
  var bgmHiddenPause = false;

  if (media.bgMusic) {
    bgmAudio.src = media.bgMusic;
    bgmReady = true;
    bgmAudio.load();
  }

  function syncMusicIcon(playing) {
    bgmBtn.classList.toggle("on", !!playing);
    bgmBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }

  bgmBtn.addEventListener("click", function () {
    if (!bgmReady) return;
    if (bgmAudio.paused) {
      bgmUserPaused = false;
      bgmAudio.play().catch(function () {});
    } else {
      bgmUserPaused = true;
      bgmAudio.pause();
    }
  });

  bgmAudio.addEventListener("play", function () {
    syncMusicIcon(true);
  });
  bgmAudio.addEventListener("pause", function () {
    syncMusicIcon(false);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (!bgmAudio.paused) {
        bgmHiddenPause = true;
        bgmAudio.pause();
      }
    } else if (bgmHiddenPause) {
      bgmHiddenPause = false;
      if (!bgmUserPaused) bgmAudio.play().catch(function () {});
    }
  });

  /* ---------- 4. OPEN INVITATION FLOW ---------- */
  function showNames() {
    if (named) return;
    named = true;
    intro.classList.add("is-names");
    document.documentElement.classList.remove("is-intro");
    dockSync();
  }

  function openInvite() {
    if (opened) return;
    opened = true;
    buzz([20, 30, 40]);

    if (bgmReady && !bgmUserPaused) {
      bgmBtn.hidden = false;
      bgmAudio.play().catch(function () {});
    }

    glitterFalling = true;
    intro.classList.add("is-go");
    intro.removeAttribute("role");
    intro.removeAttribute("tabindex");

    try {
      film.currentTime = 0;
      film.playbackRate = Number(media.videoSpeed) || 0.5;
      var p = film.play();
      if (p && p.then) {
        p.then(function () {
          intro.classList.add("is-playing");
        }).catch(function () {
          intro.classList.add("is-playing");
        });
      }
    } catch (e) {}

    intro.classList.add("is-playing");
    setTimeout(showNames, 950);
    startAutoScroll();
  }

  intro.addEventListener("click", openInvite);
  intro.addEventListener("keydown", function (e) {
    if (!opened && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openInvite();
    }
  });

  /* ---------- 5. SCROLL REVEALS ---------- */
  var rvNodes = [].slice.call(document.querySelectorAll(".rv"));
  if (still || !("IntersectionObserver" in window)) {
    rvNodes.forEach(function (el) {
      el.classList.add("is-in");
    });
  } else {
    var rio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            rio.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    rvNodes.forEach(function (el) {
      rio.observe(el);
    });
  }

  /* ---------- 6. RISING ENVELOPE LETTER ---------- */
  var env = $("#env");
  var note = $("#note");
  var risen = false;

  function envLayout() {
    if (!env || !note) return;
    var eh = env.offsetHeight;
    var nh = note.offsetHeight;
    var top = eh * 0.12;
    var lift = Math.max(0, top + nh - eh * 0.56);
    env.style.marginTop = Math.max(0, lift - top + 40) + "px";
    note.style.setProperty("--rise", (risen ? -lift : 0) + "px");
    if (!risen) {
      note.style.setProperty("--cut", Math.max(0, top + nh - eh + 16) + "px");
    }
  }

  function riseLetter() {
    if (risen) return;
    risen = true;
    envLayout();
    var t0 = performance.now();
    (function loop(now) {
      var er = env.getBoundingClientRect();
      var nr = note.getBoundingClientRect();
      note.style.setProperty("--cut", Math.max(0, nr.bottom - er.bottom + 16) + "px");
      if (now - t0 < 2600) requestAnimationFrame(loop);
    })(t0);
  }

  envLayout();
  window.addEventListener("resize", envLayout);
  if (document.fonts) document.fonts.ready.then(envLayout);

  if (still || !("IntersectionObserver" in window)) {
    riseLetter();
  } else {
    new IntersectionObserver(
      function (entries, observer) {
        if (entries[0].isIntersecting) {
          riseLetter();
          observer.disconnect();
        }
      },
      { threshold: 0.55 }
    ).observe(env);
  }

  /* ---------- 7. STICKY 3D FLIP CALENDAR ---------- */
  var MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  var wy = weddingAt.getFullYear();
  var wm = weddingAt.getMonth();
  var wd = weddingAt.getDate();
  var calMonths = [];
  for (var k = 4; k >= 0; k--) {
    var dObj = new Date(wy, wm - k, 1);
    calMonths.push([dObj.getFullYear(), dObj.getMonth()]);
  }

  function buildCalGrid(y, m) {
    var h = "<b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b><b>S</b>";
    var lead = (new Date(y, m, 1).getDay() + 6) % 7;
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < lead; i++) h += "<span></span>";
    for (var d = 1; d <= daysInMonth; d++) {
      var wkd = (lead + d - 1) % 7;
      var isWeddingDay = y === wy && m === wm && d === wd;
      h +=
        '<span class="' +
        (isWeddingDay ? "day" : wkd > 4 ? "is-we" : "") +
        '">' +
        d +
        (isWeddingDay
          ? '<svg class="ring" viewBox="0 0 100 80"><path pathLength="1" d="M60 10C38 4 12 14 10 38s22 36 46 34 38-16 34-36S66 2 40 12"/></svg>'
          : "") +
        "</span>";
    }
    return h;
  }

  var pagesEl = $("#pages");
  var N = calMonths.length;
  pagesEl.innerHTML = calMonths
    .map(function (it, i) {
      return (
        '<div class="pg" style="z-index:' +
        (50 - i) +
        '"><div class="pg__f"><p class="pg__m">' +
        MONTHS[it[1]] +
        '</p><p class="pg__y">' +
        it[0] +
        '</p><div class="pg__g">' +
        buildCalGrid(it[0], it[1]) +
        '</div></div><div class="pg__b"></div></div>'
      );
    })
    .join("");

  var pgs = [].slice.call(pagesEl.children);
  var dsec = $("#date");
  var dstage = $("#dstage");
  var desk = $("#desk");
  var landed = false;
  dsec.style.setProperty("--n", N - 1);

  function easeInOutCubic(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function calTick() {
    var r = dsec.getBoundingClientRect();
    var span = r.height - window.innerHeight;
    var p = still ? 1 : clamp(-r.top / Math.max(1, span));
    var flips = N - 1;
    var f = clamp(p / 0.8) * flips;

    pgs.forEach(function (pg, i) {
      if (i >= flips) return;
      var l = easeInOutCubic(clamp(f - i));
      pg.style.setProperty("--a", (-l * 178).toFixed(2));
      pg.style.setProperty("--o", l > 0.42 ? Math.max(0, 1 - (l - 0.42) / 0.2).toFixed(3) : 1);
      pg.style.visibility = l > 0.62 ? "hidden" : "";
      var nx = pgs[i + 1];
      if (nx) nx.firstChild.style.setProperty("--sh", (Math.sin(l * Math.PI) * 0.3).toFixed(3));
    });

    var isLanded = p > 0.84;
    if (isLanded !== landed) {
      landed = isLanded;
      desk.classList.toggle("is-landed", isLanded);
      dstage.classList.toggle("is-landed", isLanded);
      if (isLanded) buzz(20);
    }
  }

  window.addEventListener("scroll", function () { requestAnimationFrame(calTick); }, { passive: true });
  window.addEventListener("resize", calTick);
  calTick();

  /* ---------- 8. ILLUMINATED TIMELINE ---------- */
  var eve = $("#eve");
  var lis = [].slice.call(eve.querySelectorAll("li"));
  var plSm = 0;
  var plTarget = 0;
  var plRaf = 0;

  function eveDraw() {
    plSm += (plTarget - plSm) * 0.1;
    if (Math.abs(plTarget - plSm) < 0.001) plSm = plTarget;
    eve.style.setProperty("--pl", plSm.toFixed(4));
    lis.forEach(function (li, idx) {
      li.classList.toggle("is-lit", plSm >= (idx + 0.15) / Math.max(1, lis.length) - 0.08);
    });
    plRaf = plSm !== plTarget ? requestAnimationFrame(eveDraw) : 0;
  }

  function eveTick() {
    if (still) {
      plTarget = 1;
    } else {
      var r = eve.getBoundingClientRect();
      plTarget = clamp((window.innerHeight * 0.68 - r.top) / Math.max(1, r.height));
    }
    if (!plRaf) plRaf = requestAnimationFrame(eveDraw);
  }

  window.addEventListener("scroll", eveTick, { passive: true });
  eveTick();

  /* ---------- 9. GALLERY DOT SYNC ---------- */
  (function () {
    var gal = $("#gal");
    var dots = [].slice.call(document.querySelectorAll("#gdots i"));
    if (!gal || !dots.length) return;
    gal.addEventListener(
      "scroll",
      function () {
        var slide = gal.firstElementChild;
        if (!slide) return;
        var w = slide.offsetWidth + 14;
        var active = Math.round(gal.scrollLeft / Math.max(1, w));
        dots.forEach(function (d, i) {
          d.classList.toggle("on", i === active);
        });
      },
      { passive: true }
    );
  })();

  /* ---------- 10. LIVE COUNTDOWN ---------- */
  var cdTimer = null;
  var cdOver = false;
  var cdDays = $("#cdDays");
  var cdHours = $("#cdHours");
  var cdMins = $("#cdMins");
  var cdSecs = $("#cdSecs");

  function updateCountdown() {
    var diff = weddingAt.getTime() - Date.now();
    if (diff <= 0) {
      cdOver = true;
      var cdWrap = $("#countdown");
      if (cdWrap) cdWrap.style.display = "none";
      clearInterval(cdTimer);
      return;
    }
    cdDays.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    cdHours.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    cdMins.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    cdSecs.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }

  updateCountdown();
  if (!cdOver) cdTimer = setInterval(updateCountdown, 1000);

  /* ---------- 11. LOCAL GUESTBOOK WISHES ---------- */
  var LS_WISHES = "acuriqs_prem01_wishes_v2";
  var LS_LIKED = "acuriqs_prem01_liked_v2_";
  var starterWishes = [
    {
      id: "w-1",
      name: "Lady Victoria",
      msg: "Wishing you both a lifetime wrapped in grace, laughter, and endless candlelight.",
      time: "12 Jan 2027",
      likes: 4
    },
    {
      id: "w-2",
      name: "Marcus & Elena",
      msg: "Counting down the days until we raise a glass to your forever in Chicago!",
      time: "18 Jan 2027",
      likes: 2
    }
  ];
  var wishesShown = 6;

  function readWishes() {
    try {
      var raw = localStorage.getItem(LS_WISHES);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) {}
    return starterWishes.slice();
  }

  function saveWishes(list) {
    try {
      localStorage.setItem(LS_WISHES, JSON.stringify(list));
    } catch (e) {}
  }

  function renderWishes() {
    var list = readWishes();
    var countEl = $("#wishCount");
    var grid = $("#wgrid");
    var moreWrap = $("#loadmore-wrap");

    countEl.textContent = list.length
      ? "✨ " + list.length + (list.length === 1 ? " blessing received" : " blessings received")
      : "Be the first to send your wishes 🤍";

    grid.textContent = "";
    if (!list.length) {
      var emp = document.createElement("div");
      emp.className = "wish-empty";
      emp.textContent = "Be the first to send your blessings 🤍";
      grid.appendChild(emp);
      moreWrap.hidden = true;
      return;
    }

    list.slice(0, wishesShown).forEach(function (w) {
      var card = document.createElement("article");
      card.className = "wcard gw";

      var nm = document.createElement("p");
      nm.className = "wn";
      nm.textContent = w.name || "";

      var ms = document.createElement("p");
      ms.className = "wm";
      ms.textContent = "“" + (w.msg || "") + "”";

      var foot = document.createElement("div");
      foot.className = "wf";

      var dt = document.createElement("span");
      dt.className = "wd";
      dt.textContent = w.time || "";

      var like = document.createElement("button");
      like.className = "wlike no-pdf";
      like.type = "button";
      like.setAttribute("aria-label", "Bless this wish");
      var isLiked = false;
      try {
        isLiked = !!localStorage.getItem(LS_LIKED + w.id);
      } catch (e) {}
      if (isLiked) like.classList.add("liked");

      like.innerHTML =
        '<svg viewBox="0 0 24 24" width="13" height="13"><path d="M12 21s-7.5-4.7-9.4-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.4 12c-1.9 4.3-9.4 9-9.4 9z"/></svg>' +
        "<span>" + (w.likes ? String(w.likes) : "") + "</span>";

      like.addEventListener("click", function () {
        try {
          if (localStorage.getItem(LS_LIKED + w.id)) return;
          localStorage.setItem(LS_LIKED + w.id, "1");
        } catch (e) {}
        var all = readWishes();
        for (var i = 0; i < all.length; i++) {
          if (all[i].id === w.id) {
            all[i].likes = (all[i].likes || 0) + 1;
            break;
          }
        }
        saveWishes(all);
        renderWishes();
      });

      foot.appendChild(dt);
      foot.appendChild(like);
      card.appendChild(nm);
      card.appendChild(ms);
      card.appendChild(foot);
      grid.appendChild(card);
    });

    moreWrap.hidden = !(list.length > wishesShown);
  }

  $("#loadMoreBtn").addEventListener("click", function () {
    wishesShown += 6;
    renderWishes();
  });

  $("#wishForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var nameInput = $("#wisherName");
    var msgInput = $("#wisherMsg");
    var n = nameInput.value.trim();
    var m = msgInput.value.trim();
    if (!n || !m) {
      showToast("Please enter your name and a wish.", true);
      return;
    }
    var current = readWishes();
    current.unshift({
      id: "w-" + Date.now(),
      name: n,
      msg: m,
      time: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      likes: 1
    });
    saveWishes(current);
    nameInput.value = "";
    msgInput.value = "";
    renderWishes();
    showToast("Your blessing has been saved 🤍");
  });

  renderWishes();

  /* ---------- 12. PRINT / SAVE BUTTON & FLOATING DOCK ---------- */
  $("#pdfDownloadBtn").addEventListener("click", function () {
    window.print();
  });

  var dock = $("#dock");
  var wishesVis = false;
  function dockSync() {
    var past = intro.getBoundingClientRect().bottom < window.innerHeight * 0.3;
    var dr = dsec.getBoundingClientRect();
    var lr = $("#letter").getBoundingClientRect();
    var inSpecial =
      (dr.top < window.innerHeight && dr.bottom > 0) ||
      (lr.top < window.innerHeight && lr.bottom > 0);
    dock.classList.toggle("is-on", named && past && !wishesVis && !inSpecial);
  }

  window.addEventListener("scroll", function () { requestAnimationFrame(dockSync); }, { passive: true });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      wishesVis = entries[0].isIntersecting;
      dockSync();
    }).observe($("#wishes"));
  }

  /* ---------- 13. IDLE AUTO-SCROLL ---------- */
  var asRunning = false;
  var asDone = false;
  var asArmed = false;
  var asRaf = 0;
  var asLast = 0;
  var asAcc = 0;
  var asPauseUntil = 0;
  var asIdleT = 0;
  var asStartT = 0;
  var asPanels = [];
  var asPanelsAt = 0;
  var asSc = null;
  var asOldBehavior = "";

  function getScroller() {
    return document.scrollingElement || document.documentElement;
  }

  function stopY() {
    var max = asSc.scrollHeight - asSc.clientHeight;
    var targets = ["#wishes", "footer"];
    for (var i = 0; i < targets.length; i++) {
      var el = document.querySelector(targets[i]);
      if (el && el.offsetHeight > 0) {
        return Math.min(Math.round(el.getBoundingClientRect().top + asSc.scrollTop), max);
      }
    }
    return max;
  }

  function asBlocked() {
    var a = document.activeElement;
    if (getComputedStyle(document.documentElement).overflowY === "hidden") return true;
    return !!(a && a.matches && a.matches("input, select, textarea"));
  }

  function asStep(t) {
    if (!asRunning) return;
    if (!asLast) asLast = t;
    var dt = Math.min(100, t - asLast);
    asLast = t;
    if (t < asPauseUntil) {
      asRaf = requestAnimationFrame(asStep);
      return;
    }
    var pos = asSc.scrollTop;
    var end = stopY();
    if (pos >= end - 1) {
      asDone = true;
      asStop();
      return;
    }
    asAcc += (44 * dt) / 1000;
    var move = Math.floor(asAcc);
    if (move >= 1) {
      asAcc -= move;
      var y = Math.min(end, pos + move);
      var hit = null;
      if (t - asPanelsAt > 1000) {
        asPanelsAt = t;
        asPanels = [].slice.call(document.querySelectorAll("section")).filter(function (s) {
          return s.offsetHeight > 0;
        });
      }
      for (var i = 0; i < asPanels.length; i++) {
        var p = asPanels[i];
        if (p._asRested) continue;
        var top = Math.round(p.getBoundingClientRect().top + asSc.scrollTop);
        if (top > pos && top <= y) {
          hit = p;
          y = top;
          break;
        }
      }
      asSc.scrollTop = y;
      if (hit) {
        hit._asRested = true;
        asPauseUntil = t + 2400;
      }
    }
    asRaf = requestAnimationFrame(asStep);
  }

  function asStart() {
    if (asDone || asRunning) return;
    if (asBlocked()) {
      clearTimeout(asStartT);
      asStartT = setTimeout(asStart, 500);
      return;
    }
    asSc = getScroller();
    asOldBehavior = asSc.style.scrollBehavior;
    asSc.style.scrollBehavior = "auto";
    asRunning = true;
    asLast = 0;
    asPanelsAt = 0;
    asRaf = requestAnimationFrame(asStep);
  }

  function asStop() {
    clearTimeout(asStartT);
    if (!asRunning) return;
    asRunning = false;
    cancelAnimationFrame(asRaf);
    if (asSc) asSc.style.scrollBehavior = asOldBehavior;
  }

  function onGuestInteract() {
    asStop();
    clearTimeout(asIdleT);
    if (!asDone) asIdleT = setTimeout(asStart, 10000);
  }

  function startAutoScroll() {
    if (asArmed || still) return;
    asArmed = true;
    ["touchstart", "touchmove", "wheel", "mousedown", "keydown"].forEach(function (evName) {
      window.addEventListener(evName, onGuestInteract, { passive: true });
    });
    asStartT = setTimeout(asStart, 3600);
  }
})();
