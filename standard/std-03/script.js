/* Blush Stucco Tunnel Engine */
(function () {
  "use strict";
  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  var media = cfg.media || {};

  var groom = couple.groom || "Armaan";
  var bride = couple.bride || "Inara";
  var weddingAt = new Date(ev.date || "2027-10-16T18:30:00+05:30");
  var $ = function (s) { return document.querySelector(s); };

  function showToast(m) {
    var t = $("#toast"); t.textContent = m; t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2800);
  }

  document.title = groom + " & " + bride + " | Wedding Invitation";
  $("#landArabic").textContent = couple.arabicLine || "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ";
  $("#landGroom").textContent = groom;
  $("#landBride").textContent = bride;
  $("#landDate").textContent = ev.displayDate || "";

  $("#heroArabic").textContent = couple.arabicLine || "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ";
  $("#heroGroom").textContent = groom;
  $("#heroBride").textContent = bride;
  $("#heroDate").textContent = ev.displayDate || "";
  $("#heroPlace").textContent = (ev.venueName || "") + (ev.city ? ", " + ev.city : "");
  $("#inviteTagline").textContent = couple.tagline || "";
  $("#portraitImg").src = media.portraitPhoto || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80";

  $("#famGroom").textContent = couple.groomParents ? "Groom's Family: " + couple.groomParents : "";
  $("#famBride").textContent = couple.brideParents ? "Bride's Family: " + couple.brideParents : "";

  var sb = $("#schedBox");
  schedule.forEach(function (it) {
    var d = document.createElement("div"); d.className = "tl-item";
    d.innerHTML = '<b></b><span></span>';
    d.querySelector("b").textContent = it.title || "";
    d.querySelector("span").textContent = (it.time || "") + (it.place ? " · " + it.place : "");
    sb.appendChild(d);
  });

  $("#mapBtn").href = ev.mapLink || "#";
  var fmt = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var endAt = new Date(weddingAt.getTime() + 4 * 3600000);
  $("#calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(groom + " & " + bride + " — Wedding") + "&dates=" + fmt(weddingAt) + "/" + fmt(endAt) +
    "&location=" + encodeURIComponent((ev.venueName || "") + (ev.city ? ", " + ev.city : ""));

  function updateCd() {
    var diff = Math.max(0, weddingAt.getTime() - Date.now());
    $("#cdDays").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("#cdHours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    $("#cdMins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    $("#cdSecs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  updateCd(); setInterval(updateCd, 1000);

  /* Gold Dust Canvas */
  var canvas = $("#dust"), ctx = canvas ? canvas.getContext("2d") : null;
  if (ctx) {
    var pts = [];
    var resize = function () { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize(); window.addEventListener("resize", resize);
    for (var i = 0; i < 42; i++) {
      pts.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: 0.8 + Math.random() * 1.8, vx: (Math.random() - 0.5) * 0.25, vy: -0.15 - Math.random() * 0.3, a: 0.3 + Math.random() * 0.6 });
    }
    (function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -5) p.y = canvas.height + 5;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(231, 207, 162, " + p.a + ")"; ctx.fill();
      });
      requestAnimationFrame(draw);
    })();
  }

  var bgm = $("#bgmAudio"), bgmBtn = $("#bgmBtn");
  if (media.bgMusic) bgm.src = media.bgMusic;
  bgmBtn.addEventListener("click", function () {
    if (bgm.paused) { bgm.play().catch(function () {}); bgmBtn.textContent = "♫"; }
    else { bgm.pause(); bgmBtn.textContent = "♪"; }
  });

  $("#landing").addEventListener("click", function () {
    $("#landing").classList.add("gone");
    document.documentElement.classList.remove("covered");
    document.body.classList.add("opened");
    if (media.bgMusic) { bgmBtn.hidden = false; bgm.play().then(function () { bgmBtn.textContent = "♫"; }).catch(function () {}); }
  });

  var revs = [].slice.call(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revs.forEach(function (el) { io.observe(el); });
  } else { revs.forEach(function (el) { el.classList.add("vis"); }); }

  var LS = "acuriqs_std03_wishes_v1";
  function readWishes() {
    try { var r = localStorage.getItem(LS); if (r) return JSON.parse(r); } catch (e) {}
    return [{ id: "1", name: "Rohan & Sara", msg: "Wishing you endless joy beneath the blush arches!" }];
  }
  function renderWishes() {
    var list = $("#wishList"); list.textContent = "";
    readWishes().forEach(function (w) {
      var d = document.createElement("div"); d.className = "wish-card";
      d.innerHTML = '<b style="color:var(--rose-deep)"></b><p style="font-style:italic;margin-top:4px"></p>';
      d.querySelector("b").textContent = w.name; d.querySelector("p").textContent = "“" + w.msg + "”";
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
    renderWishes(); showToast("Wish sent!");
  });
  renderWishes();
})();
