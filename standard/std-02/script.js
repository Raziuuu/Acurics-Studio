/* Palace Wine Standard Engine — dynamically populated from window.INVITATION_CONFIG */
(function () {
  "use strict";

  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var media = cfg.media || {};

  var groom = couple.groom || "Rehan";
  var bride = couple.bride || "Zara";
  var initials = couple.initials || (groom.charAt(0) + " & " + bride.charAt(0));
  var weddingStr = ev.date || "2027-06-20T10:30:00+05:30";
  var weddingAt = new Date(weddingStr);
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (s) {
    return document.querySelector(s);
  };

  var toastTimer = null;
  function showToast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, 3000);
  }

  /* ---------- 1. POPULATE DYNAMIC FIELDS FROM CONFIG.JS ---------- */
  document.title = groom + " & " + bride + " — " + (ev.displayDate || "Nikah Invitation");

  $("#envCardGroom").textContent = groom.toUpperCase();
  $("#envCardBride").textContent = bride.toUpperCase();
  $("#envBadgeInitials").textContent = initials;
  $("#envBadgeDate").textContent = ev.shortDate || "20.06.27";
  $("#envFrontInitials").textContent = initials;
  $("#envFrontDate").textContent = ev.shortDate || "20.06.27";
  $("#envEyebrow").textContent = couple.eyebrow || "Nikkaah";
  $("#envDisplayDate").textContent = ev.displayDate || "";
  $("#envTime").textContent = ev.time || "";

  var coupleImg =
    media.couplePhoto ||
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80";
  var momentImg =
    media.momentPhoto ||
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80";

  $("#envPhotoLeft").src = momentImg;
  $("#envPhotoCenter").src = coupleImg;
  $("#portraitImg").src = coupleImg;

  $("#verseAr").textContent = couple.verseArabic || "وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً";
  $("#verseEn").textContent =
    couple.verseEnglish || "“And He placed between you affection and mercy.” — Qur’an 30:21";

  $("#archBismillah").textContent = couple.arabicLine || "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  $("#archSub").textContent =
    couple.arabicSub || "“In the name of Allah, the Most Gracious, the Most Merciful”";

  $("#archGroom").textContent = groom.toUpperCase();
  $("#archGroomParents").textContent = couple.groomParents ? "S/o " + couple.groomParents : "";
  $("#archGroomHouse").textContent = couple.groomHouse || "";

  $("#archBride").textContent = bride.toUpperCase();
  $("#archBrideParents").textContent = couple.brideParents ? "D/o " + couple.brideParents : "";
  $("#archBrideHouse").textContent = couple.brideHouse || "";

  $("#archDateTime").innerHTML =
    (ev.displayDate || "").replace(/^(\w+,\s*)/, "") + "<br>" + (ev.time || "");

  $("#venueName").textContent = (ev.venueName || "").toUpperCase();
  $("#venueCity").textContent = ev.city || "";
  $("#venueMapBtn").href = ev.mapLink || "#";

  var mapEmbed = $("#venueMapEmbed");
  if (ev.mapEmbedUrl) {
    mapEmbed.src = ev.mapEmbedUrl;
  } else {
    mapEmbed.style.display = "none";
  }

  /* Google Calendar URL */
  (function () {
    var fmt = function (d) {
      return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    };
    var endAt = new Date(weddingAt.getTime() + 3 * 3600000);
    $("#gcalBtn").href =
      "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
      encodeURIComponent(groom + " & " + bride + " — Nikah") +
      "&dates=" +
      fmt(weddingAt) +
      "/" +
      fmt(endAt) +
      "&location=" +
      encodeURIComponent((ev.venueName || "") + (ev.city ? ", " + ev.city : ""));
  })();

  var weekdayName = weddingAt.toLocaleDateString("en-US", { weekday: "long" });
  $("#cdSubLine").textContent =
    weekdayName + " · " + (ev.shortDate || "") + " · " + (ev.time || "");

  $("#wisherMsg").placeholder =
    "Write your wishes and du'a for " + groom + " & " + bride + "...";
  $("#footMono").textContent = groom.charAt(0) + "  ·  " + bride.charAt(0);
  $("#footTag").textContent = couple.tagline || "With love and duas from our families";

  /* ---------- 2. FLOATING 3D ROSE PETALS ---------- */
  function buildPetals() {
    if (still) return;
    var field = $("#petals");
    if (!field) return;
    var tones = ["t-light", "t-mid", "t-deep"];
    var specs = [
      { left: "2%", dur: "17s", delay: "0s", w: "15px", sway: "4.5s" },
      { left: "10%", dur: "21s", delay: "-3s", w: "12px", sway: "5.5s" },
      { left: "20%", dur: "25s", delay: "-7s", w: "18px", sway: "6s", op: "0.5" },
      { left: "32%", dur: "19s", delay: "-12s", w: "13px", sway: "4s" },
      { left: "45%", dur: "23s", delay: "-2s", w: "16px", sway: "5s", op: "0.55" },
      { left: "58%", dur: "27s", delay: "-15s", w: "11px", sway: "6.5s" },
      { left: "68%", dur: "20s", delay: "-9s", w: "15px", sway: "4.8s", op: "0.6" },
      { left: "78%", dur: "22s", delay: "-5s", w: "19px", sway: "5.2s" },
      { left: "88%", dur: "18s", delay: "-18s", w: "12px", sway: "6s", op: "0.5" },
      { left: "95%", dur: "24s", delay: "-11s", w: "15px", sway: "4.6s" },
      { left: "15%", dur: "29s", delay: "-20s", w: "10px", sway: "7s", op: "0.45" },
      { left: "50%", dur: "16s", delay: "-6s", w: "14px", sway: "4.2s" }
    ];
    specs.forEach(function (c, i) {
      var p = document.createElement("div");
      p.className = "petal " + tones[i % 3];
      p.style.left = c.left;
      p.style.setProperty("--dur", c.dur);
      p.style.setProperty("--delay", c.delay);
      p.style.setProperty("--sway", c.sway);
      p.style.setProperty("--w", c.w);
      if (c.op) p.style.opacity = c.op;
      field.appendChild(p);
    });
  }

  /* ---------- 3. COUNTDOWN ---------- */
  var cdNodes = {
    d: $("#cdDays"),
    h: $("#cdHours"),
    m: $("#cdMins"),
    s: $("#cdSecs"),
    head: $("#cdHeading")
  };
  var cdTimer = null;

  function updateCountdown() {
    var diff = weddingAt.getTime() - Date.now();
    var past = diff <= 0;
    var t = Math.abs(diff);
    var p = function (n) {
      return String(n).padStart(2, "0");
    };
    cdNodes.d.textContent = p(Math.floor(t / 86400000));
    cdNodes.h.textContent = p(Math.floor((t % 86400000) / 3600000));
    cdNodes.m.textContent = p(Math.floor((t % 3600000) / 60000));
    cdNodes.s.textContent = p(Math.floor((t % 60000) / 1000));

    if (past && cdNodes.head.dataset.flipped !== "1") {
      cdNodes.head.dataset.flipped = "1";
      cdNodes.head.textContent = "Together for";
    }
  }

  /* ---------- 4. MUSIC CONTROL ---------- */
  var bgmAudio = $("#bgmAudio");
  var bgmBtn = $("#bgmBtn");
  var bgmPlayIcon = $("#bgmPlay");
  var bgmMuteIcon = $("#bgmMute");
  var bgmUserPaused = false;
  var bgmReady = false;

  if (media.bgMusic) {
    bgmAudio.src = media.bgMusic;
    bgmReady = true;
    bgmAudio.load();
  } else {
    bgmBtn.style.display = "none";
  }

  function syncMusicIcons(playing) {
    bgmPlayIcon.style.display = playing ? "block" : "none";
    bgmMuteIcon.style.display = playing ? "none" : "block";
    bgmBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }

  function tryStartMusic() {
    if (!bgmReady || bgmUserPaused || !bgmAudio.paused) return;
    bgmAudio.play().catch(function () {});
  }

  bgmBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (!bgmReady) return;
    if (bgmAudio.paused) {
      bgmUserPaused = false;
      bgmAudio.play().catch(function () {});
    } else {
      bgmUserPaused = true;
      bgmAudio.pause();
    }
  });

  bgmAudio.addEventListener("play", function () { syncMusicIcons(true); });
  bgmAudio.addEventListener("pause", function () { syncMusicIcons(false); });

  /* Auto-unlock audio on first tap anywhere on screen */
  document.addEventListener("pointerdown", tryStartMusic, { once: true, passive: true });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      clearInterval(cdTimer);
      document.body.classList.add("paused-anim");
      if (!bgmAudio.paused) bgmAudio.pause();
    } else {
      document.body.classList.remove("paused-anim");
      updateCountdown();
      cdTimer = setInterval(updateCountdown, 1000);
    }
  });

  /* ---------- 5. GUESTBOOK WISHES (LOCAL STORAGE) ---------- */
  var LS_WISHES = "acuriqs_std02_wishes_v2";
  var LS_LIKED = "acuriqs_std02_liked_v2_";
  var starterWishes = [
    {
      id: "w-1",
      name: "Bilal & Sana",
      msg: "May Allah bless your union with eternal peace, warmth, and barakah.",
      time: "04 Jun 2027",
      likes: 4
    },
    {
      id: "w-2",
      name: "Mrs. Razia",
      msg: "Heartfelt duas for Rehan and Zara as you begin this radiant chapter together!",
      time: "11 Jun 2027",
      likes: 3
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
    var all = readWishes();
    $("#wishCount").textContent = all.length + " Wishes & Blessings";
    var grid = $("#wgrid");
    grid.textContent = "";

    all.slice(0, wishesShown).forEach(function (w) {
      var card = document.createElement("article");
      card.className = "wish";
      card.innerHTML =
        '<div class="wn"></div><div class="wm"></div><div class="wf"><span class="wd"></span>' +
        '<button class="wlike no-pdf" type="button" aria-label="Bless this wish">' +
        '<svg viewBox="0 0 24 24" width="13" height="13"><path d="M12 21s-7.5-4.7-9.4-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.4 12c-1.9 4.3-9.4 9-9.4 9z"/></svg>' +
        "<span></span></button></div>";
      card.querySelector(".wn").textContent = w.name || "";
      card.querySelector(".wm").textContent = "“" + (w.msg || "") + "”";
      card.querySelector(".wd").textContent = w.time || "";
      var like = card.querySelector(".wlike");
      like.querySelector("span").textContent = w.likes ? String(w.likes) : "";
      try {
        if (localStorage.getItem(LS_LIKED + w.id)) like.classList.add("liked");
      } catch (e) {}

      like.addEventListener("click", function () {
        try {
          if (localStorage.getItem(LS_LIKED + w.id)) return;
          localStorage.setItem(LS_LIKED + w.id, "1");
        } catch (e) {}
        var cur = readWishes();
        for (var i = 0; i < cur.length; i++) {
          if (cur[i].id === w.id) {
            cur[i].likes = (cur[i].likes || 0) + 1;
            break;
          }
        }
        saveWishes(cur);
        renderWishes();
      });

      grid.appendChild(card);
    });

    $("#loadmore-wrap").hidden = !(all.length > wishesShown);
  }

  $("#loadMoreBtn").addEventListener("click", function () {
    wishesShown += 6;
    renderWishes();
  });

  $("#wishForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var nEl = $("#wisherName");
    var mEl = $("#wisherMsg");
    var n = nEl.value.trim();
    var m = mEl.value.trim();
    if (!n || !m) {
      showToast("Please enter your name and wish.");
      return;
    }
    var cur = readWishes();
    cur.unshift({
      id: "w-" + Date.now(),
      name: n,
      msg: m,
      time: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      likes: 1
    });
    saveWishes(cur);
    nEl.value = "";
    mEl.value = "";
    renderWishes();
    showToast("Your blessing has been saved");
  });

  $("#pdfDownloadBtn").addEventListener("click", function () {
    window.print();
  });

  /* ---------- 6. BOOT REVEALS & IDLE AUTO-SCROLL ---------- */
  buildPetals();
  updateCountdown();
  cdTimer = setInterval(updateCountdown, 1000);
  renderWishes();

  $("#main").classList.add("show");

  if (still || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".rv").forEach(function (el) { el.classList.add("on"); });
    $("#envSec").classList.add("play");
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("on");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

    var envSec = $("#envSec");
    var envIo = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          envSec.classList.add("play");
          envIo.disconnect();
        }
      },
      { threshold: 0.22 }
    );
    envIo.observe(envSec);
  }

  /* Idle auto-scroll */
  if (!still) {
    var asRunning = false;
    var asDone = false;
    var asRaf = 0;
    var asLast = 0;
    var asAcc = 0;
    var asIdleT = 0;
    var asStartT = 0;
    var asSc = null;

    function asStep(t) {
      if (!asRunning) return;
      if (!asLast) asLast = t;
      var dt = Math.min(100, t - asLast);
      asLast = t;
      var end = asSc.scrollHeight - asSc.clientHeight;
      if (asSc.scrollTop >= end - 1) {
        asDone = true;
        asStop();
        return;
      }
      asAcc += (42 * dt) / 1000;
      var move = Math.floor(asAcc);
      if (move >= 1) {
        asAcc -= move;
        asSc.scrollTop = Math.min(end, asSc.scrollTop + move);
      }
      asRaf = requestAnimationFrame(asStep);
    }

    function asStart() {
      if (asDone || asRunning) return;
      var a = document.activeElement;
      if (a && a.matches && a.matches("input, textarea")) {
        asStartT = setTimeout(asStart, 1500);
        return;
      }
      asSc = document.scrollingElement || document.documentElement;
      asRunning = true;
      asLast = 0;
      asRaf = requestAnimationFrame(asStep);
    }

    function asStop() {
      clearTimeout(asStartT);
      if (!asRunning) return;
      asRunning = false;
      cancelAnimationFrame(asRaf);
    }

    ["touchstart", "touchmove", "wheel", "mousedown", "keydown"].forEach(function (evName) {
      window.addEventListener(
        evName,
        function () {
          asStop();
          clearTimeout(asIdleT);
          if (!asDone) asIdleT = setTimeout(asStart, 10000);
        },
        { passive: true }
      );
    });

    asStartT = setTimeout(asStart, 3500);
  }
})();
