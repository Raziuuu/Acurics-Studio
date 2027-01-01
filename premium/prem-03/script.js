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
  var weddingAt = new Date(ev.date || "2027-05-23T11:30:00+05:30");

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

  /* ---------- 1. TWINKLING STARFIELD ---------- */
  (function buildStars() {
    var layer = $("#starsLayer");
    if (!layer) return;
    for (var i = 0; i < 48; i++) {
      var s = document.createElement("span");
      s.className = "star";
      var sz = 1.5 + (i % 3);
      s.style.width = sz + "px";
      s.style.height = sz + "px";
      s.style.left = ((i * 19 + 7) % 98) + "%";
      s.style.top = ((i * 13 + 5) % 68) + "%";
      s.style.setProperty("--dur", (3 + (i % 4)) + "s");
      s.style.setProperty("--del", "-" + (i * 0.45) + "s");
      layer.appendChild(s);
    }
  })();

  /* ---------- 2. INJECT CONFIG DETAILS ---------- */
  document.title = groom + " & " + bride + " — Black Moon Nikah & Walima";
  $("#heroArabic").textContent = couple.arabicBismillah || "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  $("#heroEyebrow").textContent = couple.eyebrow || "The Wedding of";
  $("#heroGroom").textContent = groom;
  $("#heroBride").textContent = bride;
  $("#heroDate").textContent = ev.displayDate || "";
  $("#heroCity").textContent = ev.city || "";

  var gf = couple.groomFamily || {};
  $("#groomHeading").textContent = gf.heading || "Groom's Family";
  $("#groomRole").textContent = gf.sonLine || "Beloved son of";
  $("#groomParents").textContent = gf.parents || "";
  $("#groomGrand").textContent = gf.grandparents || "";
  $("#groomHouse").textContent = gf.houseName || "";

  var bf = couple.brideFamily || {};
  $("#brideHeading").textContent = bf.heading || "Bride's Family";
  $("#brideRole").textContent = bf.daughterLine || "Beloved daughter of";
  $("#brideParents").textContent = bf.parents || "";
  $("#brideGrand").textContent = bf.grandparents || "";
  $("#brideHouse").textContent = bf.houseName || "";

  /* Story Timeline */
  var tl = $("#storyTimeline");
  tl.textContent = "";
  story.forEach(function (item) {
    var ms = document.createElement("div");
    ms.className = "milestone";
    ms.innerHTML = '<div class="ms-date"></div><div class="ms-title"></div><p class="ms-cap"></p>';
    ms.querySelector(".ms-date").textContent = item.date || "";
    ms.querySelector(".ms-title").textContent = item.title || "";
    ms.querySelector(".ms-cap").textContent = item.caption || "";
    tl.appendChild(ms);
  });

  /* Stacked Event Cards with Embedded Google Maps */
  var stack = $("#eventsStack");
  stack.textContent = "";
  events.forEach(function (evItem) {
    var card = document.createElement("article");
    card.className = "event-card reveal";
    card.innerHTML =
      '<div class="stagger">' +
      '<h3 class="ev-name"></h3>' +
      '<div class="ev-dt"></div>' +
      '<p class="ev-venue"></p>' +
      '<p class="ev-addr"></p>' +
      '<div class="map-frame-wrap"><iframe class="map-iframe" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
      '<a class="gold-btn" target="_blank" rel="noopener noreferrer">Get Directions</a>' +
      "</div>";

    card.querySelector(".ev-name").textContent = evItem.name || "";
    card.querySelector(".ev-dt").textContent =
      (evItem.date || "") + (evItem.time ? " · " + evItem.time : "");
    card.querySelector(".ev-venue").textContent = evItem.venueName || "";
    card.querySelector(".ev-addr").textContent = evItem.address || "";

    var iframe = card.querySelector(".map-iframe");
    iframe.title = (evItem.name || "Event") + " Location Map";
    iframe.src =
      evItem.mapEmbedUrl ||
      "https://maps.google.com/maps?q=" + encodeURIComponent(evItem.coords || evItem.venueName || "Kozhikode") + "&z=14&output=embed";

    var dirLink = card.querySelector(".gold-btn");
    dirLink.href = evItem.mapLink || "#";

    stack.appendChild(card);
  });

  $("#footerNames").textContent = groom + " & " + bride;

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

  /* ---------- 4. SCROLL REVEAL OBSERVER ---------- */
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- 5. BACKGROUND AUDIO TOGGLE ---------- */
  var bgm = $("#bgmAudio");
  var bgmBtn = $("#bgmBtn");
  var bgmUserPaused = false;

  if (media.bgMusic) {
    bgm.src = media.bgMusic;
  }

  function syncAudioUI() {
    var playing = !bgm.paused;
    bgmBtn.classList.toggle("is-playing", playing);
    bgmBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }

  bgmBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (!media.bgMusic) return;
    if (bgm.paused) {
      bgmUserPaused = false;
      bgm.play().catch(function () {});
    } else {
      bgmUserPaused = true;
      bgm.pause();
    }
  });

  bgm.addEventListener("play", syncAudioUI);
  bgm.addEventListener("pause", syncAudioUI);

  /* Start soundtrack smoothly on first user interaction */
  document.addEventListener(
    "pointerdown",
    function () {
      if (media.bgMusic && !bgmUserPaused && bgm.paused) {
        bgm.play().catch(function () {});
      }
    },
    { once: true, passive: true }
  );

  /* ---------- 6. WISHES & DUAS GUESTBOOK (SUPABASE-READY ADAPTER) ---------- */
  var LS_WISHES = "acuriqs_prem03_blackmoon_wishes_v1";
  var DEFAULT_WISHES = [
    {
      id: "w-1",
      name: "Fasil & Shahina",
      msg: "Barakallahu lakuma wa baraka alaikuma — wishing you a lifetime of peace under the crescent moon.",
      time: "18 May 2027"
    },
    {
      id: "w-2",
      name: "Haji Ashraf & Family",
      msg: "Heartfelt duas for Mohammed Shamil and Rifa Mariyam. May Allah fill your home with barakah.",
      time: "20 May 2027"
    }
  ];

  /* Plug Supabase client calls cleanly into these two async functions when ready */
  async function loadGuestbookWishes() {
    try {
      var raw = localStorage.getItem(LS_WISHES);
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
      localStorage.setItem(LS_WISHES, JSON.stringify(list));
    } catch (e) {}
    return list;
  }

  async function renderGuestbook() {
    var list = await loadGuestbookWishes();
    $("#wishCount").textContent = list.length + (list.length === 1 ? " Blessing Received" : " Blessings Received");
    var wall = $("#wishWall");
    wall.textContent = "";

    list.forEach(function (w) {
      var card = document.createElement("article");
      card.className = "wish-card";
      card.innerHTML = '<div class="wish-name"></div><p class="wish-msg"></p><div class="wish-time"></div>';
      card.querySelector(".wish-name").textContent = w.name || "";
      card.querySelector(".wish-msg").textContent = "“" + (w.msg || "") + "”";
      card.querySelector(".wish-time").textContent = w.time || "";
      wall.appendChild(card);
    });
  }

  $("#wishForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var nameInput = $("#wisherName");
    var msgInput = $("#wisherMsg");
    var name = nameInput.value.trim();
    var msg = msgInput.value.trim();
    if (!name || !msg) {
      showToast("Please enter your name and a blessing.");
      return;
    }
    await saveGuestbookWish({
      id: "w-" + Date.now(),
      name: name,
      msg: msg,
      time: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    });
    nameInput.value = "";
    msgInput.value = "";
    await renderGuestbook();
    showToast("Your blessing has been posted");
  });

  renderGuestbook();
})();
