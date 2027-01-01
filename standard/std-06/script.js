/* Amalfi Coastal Door Engine */
(function () {
  "use strict";
  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  var media = cfg.media || {};

  var groom = couple.groom || "Zainul";
  var bride = couple.bride || "Ayesha";
  var weddingAt = new Date(ev.date || "2027-12-12T11:30:00+05:30");
  var $ = function (s) { return document.querySelector(s); };
  function showToast(m) {
    var t = $("#toast"); t.textContent = m; t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2800);
  }

  document.title = groom + " & " + bride + " – Nikah Invitation";
  $("#gateArabic").textContent = couple.arabicLine || "﷽";
  $("#gateNames").textContent = groom + " & " + bride;
  $("#navMono").textContent = couple.initials || (groom.charAt(0) + " & " + bride.charAt(0));
  $("#heroGroom").textContent = groom;
  $("#heroBride").textContent = bride;
  $("#inviteTagline").textContent = couple.tagline || "";
  $("#heroImg").src = media.heroPhoto || "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80";

  $("#evDate").textContent = (ev.displayDate || "") + (ev.time ? " · " + ev.time : "");
  $("#evVenue").textContent = (ev.venueName || "") + (ev.city ? ", " + ev.city : "");
  $("#dressLine").textContent = couple.dressCode ? "Attire: " + couple.dressCode : "";
  $("#famGroom").textContent = couple.groomParents ? "Groom's Family: " + couple.groomParents : "";
  $("#famBride").textContent = couple.brideParents ? "Bride's Family: " + couple.brideParents : "";

  var sl = $("#schedList");
  schedule.forEach(function (it) {
    var p = document.createElement("p"); p.style.marginTop = "8px";
    p.innerHTML = '<b></b> · <span></span>';
    p.querySelector("b").textContent = it.title || "";
    p.querySelector("span").textContent = (it.time || "") + (it.place ? " · " + it.place : "");
    sl.appendChild(p);
  });

  $("#mapBtn").href = ev.mapLink || "#";
  var fmt = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var endAt = new Date(weddingAt.getTime() + 4 * 3600000);
  $("#calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(groom + " & " + bride + " — Nikah") + "&dates=" + fmt(weddingAt) + "/" + fmt(endAt) +
    "&location=" + encodeURIComponent((ev.venueName || "") + (ev.city ? ", " + ev.city : ""));

  function updateCd() {
    var diff = Math.max(0, weddingAt.getTime() - Date.now());
    $("#cdDays").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("#cdHours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    $("#cdMins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    $("#cdSecs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  updateCd(); setInterval(updateCd, 1000);

  /* Two-layer Bougainvillea Petals */
  var pf = $("#petals");
  for (var i = 0; i < 12; i++) {
    var wrap = document.createElement("div"); wrap.className = "pf";
    wrap.style.left = (i * 8 + 4) % 96 + "%";
    wrap.style.setProperty("--dur", (11 + (i % 5) * 2) + "s");
    wrap.style.setProperty("--del", "-" + (i * 1.4) + "s");
    var leaf = document.createElement("div"); leaf.className = "pl";
    wrap.appendChild(leaf); pf.appendChild(wrap);
  }

  var bgm = $("#bgmAudio"), bgmBtn = $("#bgmBtn");
  if (media.bgMusic) bgm.src = media.bgMusic;
  bgmBtn.addEventListener("click", function () {
    if (bgm.paused) { bgm.play().catch(function () {}); bgmBtn.textContent = "♫"; }
    else { bgm.pause(); bgmBtn.textContent = "♪"; }
  });

  $("#gate").addEventListener("click", function () {
    $("#gate").classList.add("gone");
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

  var LS = "acuriqs_std06_wishes_v1";
  function readWishes() {
    try { var r = localStorage.getItem(LS); if (r) return JSON.parse(r); } catch (e) {}
    return [{ id: "1", name: "Sameer & Hina", msg: "May your life bloom as brightly as coastal bougainvillea!" }];
  }
  function renderWishes() {
    var list = $("#wishList"); list.textContent = "";
    readWishes().forEach(function (w) {
      var d = document.createElement("div"); d.className = "wish-card";
      d.innerHTML = '<b style="color:var(--blue-deep)"></b><p style="font-style:italic;margin-top:4px"></p>';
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
