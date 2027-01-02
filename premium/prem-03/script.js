/* Black Moon Kerala Muslim Nikah & Walima Engine */
(function () {
  "use strict";

  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var story = Array.isArray(cfg.story) ? cfg.story : [];
  var events = Array.isArray(cfg.events) ? cfg.events : [];
  var media = cfg.media || {};

  var groom = couple.groom || "Mohammed Shamil";
  var bride = couple.bride || "Rifa Mariyam";
  var weddingAt = new Date(ev.date || "2027-05-18T13:00:00+05:30");

  var $ = function (s) {
    return document.querySelector(s);
  };

  function showToast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(function () {
      t.classList.remove("show");
    }, 2800);
  }

  /* ---------- 1. FIREFLIES CANVAS IN NIGHT BACKDROP ---------- */
  (function initFireflies() {
    var c = $("#fireflies");
    var ctx = c ? c.getContext("2d") : null;
    if (!ctx) return;
    var dots = [];
    var resize = function () {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    for (var i = 0; i < 48; i++) {
      dots.push({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        r: 0.8 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.1 - Math.random() * 0.28,
        ph: Math.random() * Math.PI * 2
      });
    }
    (function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      dots.forEach(function (d) {
        d.x += d.vx;
        d.y += d.vy;
        d.ph += 0.04;
        if (d.y < -8) d.y = c.height + 8;
        if (d.x < -8) d.x = c.width + 8;
        if (d.x > c.width + 8) d.x = -8;
        var alpha = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(d.ph));
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(243, 229, 171, " + alpha.toFixed(3) + ")";
        ctx.fill();
      });
      requestAnimationFrame(draw);
    })();
  })();

  /* ---------- 2. POPULATE DYNAMIC CONTENT ---------- */
  document.title = groom + " & " + bride + " — Black Moon Nikah & Walima";
  $("#heroArabic").textContent = couple.arabicBismillah || "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  $("#heroEyebrow").textContent = couple.eyebrow || "The Wedding of";
  $("#heroGroom").textContent = groom;
  $("#heroBride").textContent = bride;
  $("#heroDateLine").textContent = ev.displayDate || "";
  $("#heroPlaceLine").textContent = couple.tagline || ("Nikkah & Walima • " + (ev.city || ""));

  var gf = couple.groomFamily || {};
  $("#groomHeading").textContent = gf.heading || "Groom's Family";
  $("#groomParents").textContent = gf.parents || "";
  $("#groomGrand").textContent = gf.grandparents || "";
  $("#groomHouse").textContent = gf.houseName || "";

  var bf = couple.brideFamily || {};
  $("#brideHeading").textContent = bf.heading || "Bride's Family";
  $("#brideParents").textContent = bf.parents || "";
  $("#brideGrand").textContent = bf.grandparents || "";
  $("#brideHouse").textContent = bf.houseName || "";

  /* 3 Side-by-Side Event Cards */
  var trio = $("#eventsTrio");
  trio.textContent = "";
  events.forEach(function (evItem) {
    var card = document.createElement("div");
    card.className = "trio-card";
    card.innerHTML =
      '<div class="trio-name"></div>' +
      '<div class="trio-meta"></div>' +
      '<button class="trio-btn" type="button">Location Map</button>';
    card.querySelector(".trio-name").textContent = evItem.name || "";
    card.querySelector(".trio-meta").innerHTML =
      (evItem.shortDate || "") + "<br>" + (evItem.shortTime || "");
    card.querySelector(".trio-btn").addEventListener("click", function () {
      var target = document.getElementById(evItem.id || "when-where");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    trio.appendChild(card);
  });

  /* Story Timeline */
  var tl = $("#storyTimeline");
  tl.textContent = "";
  story.forEach(function (item) {
    var ms = document.createElement("div");
    ms.className = "ms";
    ms.innerHTML = '<div class="ms-dt"></div><div class="ms-ttl"></div><p class="ms-cap"></p>';
    ms.querySelector(".ms-dt").textContent = item.date || "";
    ms.querySelector(".ms-ttl").textContent = item.title || "";
    ms.querySelector(".ms-cap").textContent = item.caption || "";
    tl.appendChild(ms);
  });

  /* Embedded Google Maps & Directions Section */
  var mapsStack = $("#mapsStack");
  mapsStack.textContent = "";
  events.forEach(function (evItem) {
    var block = document.createElement("div");
    block.className = "map-card";
    if (evItem.id) block.id = evItem.id;
    block.innerHTML =
      '<h3 class="trio-name" style="font-size:20px"></h3>' +
      '<p class="fam-sub"></p>' +
      '<p style="font-size:15px;color:#fff;margin-top:4px"></p>' +
      '<p class="fam-sub" style="margin-top:2px"></p>' +
      '<div class="map-iframe-wrap"><iframe class="map-iframe" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
      '<a class="gold-pill-btn" target="_blank" rel="noopener noreferrer">Get Directions</a>';

    block.querySelector("h3").textContent = evItem.name || "";
    block.querySelectorAll(".fam-sub")[0].textContent =
      (evItem.date || "") + (evItem.time ? " · " + evItem.time : "");
    block.querySelectorAll("p")[1].textContent = evItem.venueName || "";
    block.querySelectorAll(".fam-sub")[1].textContent = evItem.address || "";

    var iframe = block.querySelector(".map-iframe");
    iframe.title = (evItem.name || "Venue") + " Google Map";
    iframe.src =
      evItem.mapEmbedUrl ||
      "https://maps.google.com/maps?q=" + encodeURIComponent(evItem.coords || "Kozhikode") + "&z=14&output=embed";

    block.querySelector("a").href = evItem.mapLink || "#";
    mapsStack.appendChild(block);
  });

  $("#footerCouple").textContent = groom + " & " + bride;

  /* ---------- 3. LIVE COUNTDOWN ---------- */
  function updateCountdown() {
    var diff = Math.max(0, weddingAt.getTime() - Date.now());
    $("#cdDays").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("#cdHours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    $("#cdMins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    $("#cdSecs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- 4. AUTOMATIC BGM PLAYBACK + FLOATING TOGGLE ---------- */
  var bgm = $("#bgmAudio");
  var bgmFab = $("#bgmFab");
  var userPausedBgm = false;

  if (media.bgMusic) {
    bgm.src = media.bgMusic;
  }

  function syncAudioUI() {
    if (!bgmFab) return;
    bgmFab.classList.toggle("is-playing", !bgm.paused);
  }

  function cleanupAutoplayUnlock() {
    window.removeEventListener("pointerdown", unlockAutoplay);
    window.removeEventListener("touchstart", unlockAutoplay);
    window.removeEventListener("click", unlockAutoplay);
    window.removeEventListener("keydown", unlockAutoplay);
  }

  function startBgm() {
    if (!media.bgMusic || userPausedBgm) return;
    var p = bgm.play();
    if (p && typeof p.then === "function") {
      p.then(function () {
        cleanupAutoplayUnlock();
        syncAudioUI();
      }).catch(function () {});
    }
  }

  function unlockAutoplay(e) {
    if (e && bgmFab && (e.target === bgmFab || bgmFab.contains(e.target))) return;
    startBgm();
  }

  if (bgmFab) {
    bgmFab.addEventListener("click", function () {
      if (!media.bgMusic) return;
      if (bgm.paused) {
        userPausedBgm = false;
        bgm.play().catch(function () {});
      } else {
        userPausedBgm = true;
        cleanupAutoplayUnlock();
        bgm.pause();
      }
    });
  }

  bgm.addEventListener("play", syncAudioUI);
  bgm.addEventListener("pause", syncAudioUI);

  if (media.bgMusic) {
    startBgm();
    window.addEventListener("pointerdown", unlockAutoplay, { passive: true });
    window.addEventListener("touchstart", unlockAutoplay, { passive: true });
    window.addEventListener("click", unlockAutoplay);
    window.addEventListener("keydown", unlockAutoplay);
  }

  /* ---------- 5. SCROLL REVEALS ---------- */
  var rvs = [].slice.call(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("vis");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    rvs.forEach(function (el) {
      io.observe(el);
    });
  } else {
    rvs.forEach(function (el) {
      el.classList.add("vis");
    });
  }

  /* ---------- 6. WISHES & DUAS GUESTBOOK (SUPABASE-READY) ---------- */
  var LS_KEY = "acuriqs_prem03_blackmoon_wishes_v2";
  var DEFAULT_WISHES = [
    {
      id: "w-1",
      name: "Uncle Faisal & Family",
      msg: "Barakallahu Lakuma! Wishing you both a blessed life."
    },
    {
      id: "w-2",
      name: "Amina & Shabeer",
      msg: "May Allah bless your nikah with eternal affection, harmony, and barakah."
    }
  ];

  async function loadGuestbookWishes() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) {}
    return DEFAULT_WISHES.slice();
  }

  async function saveGuestbookWish(entry) {
    var list = await loadGuestbookWishes();
    list.unshift(entry);
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(list));
    } catch (e) {}
    return list;
  }

  async function renderGuestbook() {
    var list = await loadGuestbookWishes();
    var wall = $("#wishWall");
    wall.textContent = "";
    list.forEach(function (w) {
      var item = document.createElement("div");
      item.className = "wish-entry";
      item.innerHTML = "<p></p><small></small>";
      item.querySelector("p").textContent = "“" + (w.msg || "") + "”";
      item.querySelector("small").textContent = "— " + (w.name || "");
      wall.appendChild(item);
    });
  }

  $("#wishForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var nEl = $("#wisherName");
    var mEl = $("#wisherMsg");
    var name = nEl.value.trim();
    var msg = mEl.value.trim();
    if (!name || !msg) {
      showToast("Please enter your name and blessing.");
      return;
    }
    await saveGuestbookWish({ id: "w-" + Date.now(), name: name, msg: msg });
    nEl.value = "";
    mEl.value = "";
    await renderGuestbook();
    showToast("Blessing posted!");
  });

  renderGuestbook();
})();
