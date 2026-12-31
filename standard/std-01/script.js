/* Fresco Standard Engine — dynamically binds all details from window.INVITATION_CONFIG */
(function () {
  "use strict";

  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  var media = cfg.media || {};

  var groom = couple.groom || "Zaid";
  var bride = couple.bride || "Inaya";
  var initials = couple.initials || (groom.charAt(0) + " & " + bride.charAt(0));
  var weddingStr = ev.date || "2027-05-15T11:30:00+05:30";
  var weddingAt = new Date(weddingStr);
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var opened = false;

  var $ = function (s) {
    return document.querySelector(s);
  };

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

  /* ---------- 1. INJECT CONFIG DETAILS ---------- */
  document.title = groom + " & " + bride + " — Nikah Invitation";

  var coverLabel = $("#coverLabel");
  if (coverLabel) coverLabel.textContent = initials;

  $("#heroArabic").textContent = couple.arabicLine || "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  $("#heroEyebrow").textContent = couple.eyebrow || "The Nikah";
  $("#heroGroom").textContent = groom;
  $("#heroBride").textContent = bride;
  $("#heroWelcomeLine").textContent =
    couple.welcomeLine || "We invite you to grace the nikah of our beloved children";

  var monthName = weddingAt.toLocaleDateString("en-US", { month: "long" });
  var weekdayName = weddingAt.toLocaleDateString("en-US", { weekday: "long" });
  var dayNum = String(weddingAt.getDate()).padStart(2, "0");
  var yearNum = String(weddingAt.getFullYear());

  $("#heroMonth").textContent = monthName;
  $("#heroDay").textContent = dayNum;
  $("#heroWeekday").textContent = weekdayName;
  $("#heroYear").textContent = yearNum;
  $("#heroPlace").textContent =
    (ev.venueName || "") + (ev.venueName && ev.city ? ", " : "") + (ev.city || "");

  $("#cdSub").textContent = "Until " + (ev.shortDate || dayNum + " " + monthName + " " + yearNum);

  $("#welcomeTagline").textContent = couple.tagline || "";
  $("#welcomeVerse").textContent = couple.verse || "";
  $("#welcomeRef").textContent = couple.verseRef || "";
  $("#welcomeSig").textContent = couple.parentsText || "";

  var galleryUrls = Array.isArray(media.gallery) && media.gallery.length >= 3
    ? media.gallery
    : [
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80"
      ];
  ["gPhoto1", "gPhoto2", "gPhoto3"].forEach(function (id, idx) {
    var img = document.getElementById(id);
    if (img && galleryUrls[idx]) img.src = galleryUrls[idx];
  });

  $("#celVenue").textContent = ev.venueName || "";
  $("#celCity").textContent = ev.city || "";
  $("#celDate").textContent = ev.displayDate || (weekdayName + ", " + dayNum + " " + monthName + " " + yearNum);
  $("#celTime").textContent = ev.time || "";
  $("#celMapLink").href = ev.mapLink || "#";

  $("#dayCaption").textContent = "Nikah · " + weekdayName + " " + weddingAt.getDate() + " " + monthName;

  /* 5-day date strip centered on wedding date */
  var strip = $("#dateStrip");
  strip.textContent = "";
  for (var offset = -2; offset <= 2; offset++) {
    var dTemp = new Date(weddingAt);
    dTemp.setDate(weddingAt.getDate() + offset);
    if (offset === 0) {
      var activeSpan = document.createElement("span");
      activeSpan.className = "on";
      activeSpan.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21s-8.5-5.3-8.5-11.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.6C20.5 15.7 12 21 12 21z"/></svg>' +
        "<i>" + dTemp.getDate() + "</i>";
      strip.appendChild(activeSpan);
    } else {
      var sp = document.createElement("span");
      sp.textContent = dTemp.getDate();
      strip.appendChild(sp);
    }
  }

  /* Timeline motifs SVG snippets */
  var motifSvgs = [
    '<svg class="motif" viewBox="0 0 80 60" fill="none" aria-hidden="true"><path d="M15,54 V26 C15,12 28,6 40,6 C52,6 65,12 65,26 V54 Z" stroke="currentColor" stroke-width="1.2"/><path d="M24,54 V28 C24,18 32,14 40,14 C48,14 56,18 56,28 V54" stroke="currentColor" stroke-opacity="0.55" stroke-width="1"/></svg>',
    '<svg class="motif" viewBox="0 0 80 60" fill="none" aria-hidden="true"><circle cx="40" cy="30" r="18" stroke="currentColor" stroke-width="1.2"/><path d="M22,30 H58 M40,12 V48" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/><circle cx="40" cy="30" r="5" fill="currentColor" fill-opacity="0.22"/></svg>',
    '<svg class="motif" viewBox="0 0 80 60" fill="none" aria-hidden="true"><path d="M20,44 C30,22 50,22 60,44" stroke="currentColor" stroke-width="1.2"/><path d="M40,10 L44,24 L40,34 L36,24 Z" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1"/></svg>'
  ];

  var tl = $("#timeline");
  tl.textContent = "";
  schedule.forEach(function (item, idx) {
    var row = document.createElement("div");
    row.className = "ti rv";
    var textBlock = document.createElement("div");
    textBlock.className = "t";
    textBlock.innerHTML = "<small></small><h3></h3><p></p>";
    textBlock.querySelector("small").textContent = item.time || item.dateTime || "";
    textBlock.querySelector("h3").textContent = item.title || "";
    textBlock.querySelector("p").textContent = item.place || item.description || "";
    row.appendChild(textBlock);
    row.insertAdjacentHTML("beforeend", motifSvgs[idx % motifSvgs.length]);
    tl.appendChild(row);
  });

  $("#famGroom").textContent = groom;
  $("#famGroomLine").innerHTML =
    "Son of " + (couple.groomFamily || "") +
    (couple.groomAddress ? "<br>" + couple.groomAddress : "");
  $("#famGroomGrand").textContent = couple.groomGrandparents || "";

  $("#famBride").textContent = bride;
  $("#famBrideLine").innerHTML =
    "Daughter of " + (couple.brideFamily || "") +
    (couple.brideAddress ? "<br>" + couple.brideAddress : "");

  $("#cardVenue").textContent = ev.venueName || "";
  $("#cardBigDate").textContent = weddingAt.getDate() + " " + monthName;
  $("#cardDayTime").textContent = weekdayName + " · " + (ev.time || "");
  $("#cardAddress").textContent = ev.address || ((ev.venueName || "") + ", " + (ev.city || ""));
  $("#cardDirectionsLink").href = ev.mapLink || "#";
  $("#cardRoute").textContent = ev.routeNote || "Accessible via main city approach road";

  /* Generate .ics Calendar File Download */
  (function () {
    var endAt = new Date(weddingAt.getTime() + 4 * 3600000);
    var fmtIcs = function (d) {
      return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    };
    var ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Acuriqs Studio//Nikah Invitation//EN",
      "BEGIN:VEVENT",
      "UID:fresco-" + yearNum + "@acuriqs.studio",
      "DTSTAMP:" + fmtIcs(new Date()),
      "DTSTART:" + fmtIcs(weddingAt),
      "DTEND:" + fmtIcs(endAt),
      "SUMMARY:Nikah · " + groom + " & " + bride,
      "LOCATION:" + (ev.venueName || "") + (ev.city ? ", " + ev.city : ""),
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    var btn = $("#icsDownloadBtn");
    btn.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
    btn.download = (groom + "-" + bride + "-Nikah.ics").replace(/\s+/g, "-");
  })();

  $("#wishesSub").textContent = "A word for " + groom + " & " + bride;
  $("#footGroom").textContent = groom;
  $("#footBride").textContent = bride;
  $("#footDate").textContent = ev.shortDate || (weddingAt.getDate() + " " + monthName + " " + yearNum);
  $("#footClosing").textContent = couple.closingTitle || "";
  $("#footNote").textContent = couple.closingNote || "";

  /* ---------- 2. GALLERY SWIPE DOT SYNC ---------- */
  (function () {
    var gal = $("#gal");
    var dots = [].slice.call(document.querySelectorAll("#gdots i"));
    if (!gal || !dots.length) return;
    gal.addEventListener(
      "scroll",
      function () {
        var slide = gal.firstElementChild;
        if (!slide) return;
        var w = slide.offsetWidth + 18;
        var k = Math.round(gal.scrollLeft / Math.max(1, w));
        dots.forEach(function (d, i) {
          d.classList.toggle("on", i === k);
        });
      },
      { passive: true }
    );
  })();

  /* ---------- 3. COUNTDOWN ---------- */
  var cdNodes = {
    d: $("#cdDays"),
    h: $("#cdHours"),
    m: $("#cdMins"),
    s: $("#cdSecs"),
    head: $("#cdHeading"),
    sub: $("#cdSub")
  };
  var cdTimer = null;
  var lastSec = "";

  function updateCountdown() {
    var diff = weddingAt.getTime() - Date.now();
    var past = diff <= 0;
    var d = Math.abs(diff);
    var secStr = String(Math.floor((d % 60000) / 1000)).padStart(2, "0");

    cdNodes.d.textContent = String(Math.floor(d / 86400000)).padStart(2, "0");
    cdNodes.h.textContent = String(Math.floor((d % 86400000) / 3600000)).padStart(2, "0");
    cdNodes.m.textContent = String(Math.floor((d % 3600000) / 60000)).padStart(2, "0");
    cdNodes.s.textContent = secStr;

    if (!still && secStr !== lastSec) {
      lastSec = secStr;
      cdNodes.s.classList.add("tick");
      setTimeout(function () {
        cdNodes.s.classList.remove("tick");
      }, 220);
    }

    if (past && cdNodes.head.dataset.flipped !== "1") {
      cdNodes.head.dataset.flipped = "1";
      cdNodes.head.textContent = "Together for";
      cdNodes.sub.textContent = "Married since " + (ev.shortDate || "");
    }
  }

  updateCountdown();
  cdTimer = setInterval(updateCountdown, 1000);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      clearInterval(cdTimer);
    } else {
      updateCountdown();
      cdTimer = setInterval(updateCountdown, 1000);
    }
  });

  /* ---------- 4. MUSIC CONTROL ---------- */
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

  function setMusicIcon(playing) {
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

  bgmAudio.addEventListener("play", function () { setMusicIcon(true); });
  bgmAudio.addEventListener("pause", function () { setMusicIcon(false); });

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

  /* ---------- 5. COVER REVEAL & SCROLL ANIMATIONS ---------- */
  var root = document.documentElement;
  var cover = $("#cover");
  var gone = false;

  function dropCover() {
    if (gone) return;
    gone = true;
    cover.classList.add("gone");
    root.classList.remove("covered");
    window.scrollTo(0, 0);
    setTimeout(function () {
      root.classList.add("shown");
    }, 100);
  }

  function openInvite() {
    if (opened) return;
    opened = true;
    cover.classList.add("playing");

    if (bgmReady && !bgmUserPaused) {
      bgmBtn.hidden = false;
      bgmAudio.play().catch(function () {});
    }

    setTimeout(dropCover, still ? 80 : 750);
    startAutoScroll();
  }

  cover.addEventListener("click", openInvite);
  cover.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInvite();
    }
  });

  var rv = [].slice.call(document.querySelectorAll(".rv"));
  if (!("IntersectionObserver" in window) || still) {
    rv.forEach(function (el) { el.classList.add("vis"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("vis");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    rv.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 6. LOCAL GUESTBOOK WISHES ---------- */
  var LS_WISHES = "acuriqs_std01_wishes_v3";
  var LS_LIKED = "acuriqs_std01_liked_v3_";
  var starterWishes = [
    {
      id: "w-1",
      name: "Amina & Faisal",
      msg: "Barakallahu lakuma wa baraka alaikuma — wishing you a lifetime of peace and joy.",
      time: "14 Apr 2027",
      likes: 5
    },
    {
      id: "w-2",
      name: "Dr. Khalid",
      msg: "Warmest prayers and congratulations to both families ahead of the blessed nikah!",
      time: "22 Apr 2027",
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
    var countEl = $("#wishCount");
    var grid = $("#wgrid");
    var moreWrap = $("#loadmore-wrap");

    countEl.textContent = all.length
      ? "✨ " + all.length + (all.length === 1 ? " blessing received" : " blessings received")
      : "Be the first to send your duas 🤍";

    grid.textContent = "";
    if (!all.length) {
      var e = document.createElement("div");
      e.className = "wish-empty";
      e.textContent = "Be the first to send your blessings 🤍";
      grid.appendChild(e);
      moreWrap.hidden = true;
      return;
    }

    all.slice(0, wishesShown).forEach(function (w) {
      var card = document.createElement("article");
      card.className = "gw";
      card.innerHTML =
        '<p class="wn"></p><p class="wm"></p><div class="wf"><span class="wd"></span>' +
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

    moreWrap.hidden = !(all.length > wishesShown);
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
    var cur = readWishes();
    cur.unshift({
      id: "w-" + Date.now(),
      name: n,
      msg: m,
      time: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      likes: 1
    });
    saveWishes(cur);
    nameInput.value = "";
    msgInput.value = "";
    renderWishes();
    showToast("Your blessing has been saved 🤍");
  });

  renderWishes();

  /* Print / Save invitation */
  $("#pdfDownloadBtn").addEventListener("click", function () {
    window.print();
  });

  /* ---------- 7. IDLE AUTO-SCROLL ---------- */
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
    if (root.classList.contains("covered")) return true;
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
    asAcc += (45 * dt) / 1000;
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
        asPauseUntil = t + 2600;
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

  function guestTook() {
    asStop();
    clearTimeout(asIdleT);
    if (!asDone) asIdleT = setTimeout(asStart, 10000);
  }

  function startAutoScroll() {
    if (asArmed || still) return;
    asArmed = true;
    ["touchstart", "touchmove", "wheel", "mousedown", "keydown"].forEach(function (evName) {
      window.addEventListener(evName, guestTook, { passive: true });
    });
    asStartT = setTimeout(asStart, 3200);
  }
})();
