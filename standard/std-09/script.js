/* Mauve Velvet Editorial Engine */
(function () {
  "use strict";
  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  var media = cfg.media || {};

  var groom = couple.groom || "Hammad";
  var bride = couple.bride || "Alizah";
  var initials = couple.initials || (groom.charAt(0) + " & " + bride.charAt(0));
  var weddingAt = new Date(ev.date || "2027-09-05T16:00:00+05:30");

  var $ = function (s) { return document.querySelector(s); };
  function showToast(m) {
    var t = $("#toast"); t.textContent = m; t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2800);
  }

  document.title = groom + " & " + bride + " — Nikah Invitation";
  $("#openArabic").textContent = couple.bismillah || "";
  $("#openMono").textContent = initials;
  $("#openDate").textContent = ev.displayDate || "";
  $("#navMono").textContent = initials;

  $("#heroEyebrow").textContent = couple.eyebrow || "";
  $("#heroVerse").textContent = couple.verse || "";
  $("#heroGroom").textContent = groom;
  $("#heroBride").textContent = bride;
  $("#heroTagline").textContent = couple.tagline || "";

  var dStrip = $("#dateStrip");
  var items = [
    { v: weddingAt.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(), l: "Day" },
    { v: String(weddingAt.getDate()).padStart(2, "0"), l: "Date" },
    { v: weddingAt.toLocaleDateString("en-US", { month: "short" }).toUpperCase(), l: "Month" },
    { v: String(weddingAt.getFullYear()), l: "Year" },
    { v: weddingAt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }).split(" ")[0], l: weddingAt.getHours() >= 12 ? "PM" : "AM" }
  ];
  items.forEach(function (it) {
    var el = document.createElement("div"); el.className = "ds-item";
    el.innerHTML = '<span class="ds-val"></span><span class="ds-lbl"></span>';
    el.querySelector(".ds-val").textContent = it.v;
    el.querySelector(".ds-lbl").textContent = it.l;
    dStrip.appendChild(el);
  });

  var slides = Array.isArray(media.slides) && media.slides.length ? media.slides : [
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"
  ];
  var slider = $("#heroSlider");
  slides.forEach(function (src, i) {
    var div = document.createElement("div");
    div.className = "photo-slide" + (i === 0 ? " active" : "");
    var img = document.createElement("img"); img.src = src; img.alt = groom + " & " + bride;
    div.appendChild(img); slider.appendChild(div);
  });
  if (slides.length > 1) {
    var idx = 0;
    setInterval(function () {
      var all = slider.querySelectorAll(".photo-slide");
      all[idx].classList.remove("active");
      idx = (idx + 1) % all.length;
      all[idx].classList.add("active");
    }, 4200);
  }

  var sg = $("#schedGrid");
  schedule.forEach(function (s) {
    var c = document.createElement("div"); c.className = "ecard";
    c.innerHTML = '<h3></h3><div class="tm"></div><p></p>';
    c.querySelector("h3").textContent = s.title || "";
    c.querySelector(".tm").textContent = s.time || "";
    c.querySelector("p").textContent = s.place || "";
    sg.appendChild(c);
  });

  $("#mapBtn").href = ev.mapLink || "#";
  var fmt = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var endAt = new Date(weddingAt.getTime() + 4 * 3600000);
  $("#calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(groom + " & " + bride + " — Nikah") + "&dates=" + fmt(weddingAt) + "/" + fmt(endAt) +
    "&location=" + encodeURIComponent((ev.venueName || "") + (ev.city ? ", " + ev.city : ""));

  $("#attireTitle").textContent = couple.attireTitle || "Evening Pastels";
  $("#attireNote").textContent = couple.attireNote || "";
  $("#famGroom").textContent = couple.groomFamily || "";
  $("#famBride").textContent = couple.brideFamily || "";
  $("#footNames").textContent = groom + " & " + bride;
  $("#footPlace").textContent = (ev.venueName || "") + (ev.city ? ", " + ev.city : "");

  function updateCd() {
    var diff = Math.max(0, weddingAt.getTime() - Date.now());
    $("#cdDays").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("#cdHours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    $("#cdMins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    $("#cdSecs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  updateCd(); setInterval(updateCd, 1000);

  window.addEventListener("scroll", function () {
    var doc = document.documentElement;
    var pct = (doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight)) * 100;
    $("#progressBar").style.width = Math.min(100, pct) + "%";
  }, { passive: true });

  var bgm = $("#bgmAudio"), bgmBtn = $("#bgmBtn");
  if (media.bgMusic) bgm.src = media.bgMusic;
  bgmBtn.addEventListener("click", function () {
    if (bgm.paused) { bgm.play().catch(function () {}); bgmBtn.textContent = "♫"; }
    else { bgm.pause(); bgmBtn.textContent = "♪"; }
  });

  $("#enterBtn").addEventListener("click", function () {
    $("#opening").classList.add("gone");
    document.documentElement.classList.remove("covered");
    if (media.bgMusic) { bgmBtn.hidden = false; bgm.play().then(function () { bgmBtn.textContent = "♫"; }).catch(function () {}); }
  });

  var revs = [].slice.call(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revs.forEach(function (el) { io.observe(el); });
  } else { revs.forEach(function (el) { el.classList.add("vis"); }); }

  var LS = "acuriqs_std09_wishes_v1";
  function readWishes() {
    try { var r = localStorage.getItem(LS); if (r) return JSON.parse(r); } catch (e) {}
    return [{ id: "1", name: "Nadia & Samir", msg: "Sending endless blessings for a radiant future together!" }];
  }
  function renderWishes() {
    var list = $("#wishList"); list.textContent = "";
    readWishes().forEach(function (w) {
      var d = document.createElement("div"); d.className = "wish-card";
      d.innerHTML = '<b style="color:var(--sepia)"></b><p style="font-style:italic;margin-top:4px"></p>';
      d.querySelector("b").textContent = w.name;
      d.querySelector("p").textContent = "“" + w.msg + "”";
      list.appendChild(d);
    });
  }
  $("#wishForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#wisherName").value.trim(), m = $("#wisherMsg").value.trim();
    if (!n || !m) { showToast("Please enter your name and wish."); return; }
    var all = readWishes(); all.unshift({ id: String(Date.now()), name: n, msg: m });
    try { localStorage.setItem(LS, JSON.stringify(all)); } catch (e) {}
    $("#wisherName").value = ""; $("#wisherMsg").value = "";
    renderWishes(); showToast("Wish posted!");
  });
  renderWishes();
})();
