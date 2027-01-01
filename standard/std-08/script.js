/* Warm Ochre Seal Engine */
(function () {
  "use strict";
  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  var media = cfg.media || {};

  var groom = couple.groom || "Daniyal";
  var bride = couple.bride || "Mahira";
  var initials = couple.initials || (groom.charAt(0) + " & " + bride.charAt(0));
  var weddingAt = new Date(ev.date || "2027-08-14T16:30:00+05:30");

  var $ = function (s) { return document.querySelector(s); };
  function showToast(m) {
    var t = $("#toast"); t.textContent = m; t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2800);
  }

  document.title = groom + " & " + bride + " — " + (ev.fullDate || "Nikah Invitation");
  $("#landEyebrow").textContent = couple.eyebrow || "Bismillahir Rahmanir Raheem";
  $("#sealBadge").textContent = groom.charAt(0) + " " + bride.charAt(0);
  $("#landTagline").textContent = couple.tagline || "";
  $("#landGroom").textContent = groom.toUpperCase();
  $("#landBride").textContent = bride.toUpperCase();
  $("#landDate").textContent = (ev.displayDate || "") + (ev.city ? " · " + ev.city : "");

  $("#monoSvgText").textContent = initials;
  $("#groomLine").textContent = couple.groomParents ? "S/o " + couple.groomParents : "";
  $("#mainGroom").textContent = groom;
  $("#mainBride").textContent = bride;
  $("#brideLine").textContent = couple.brideParents ? "D/o " + couple.brideParents : "";
  $("#coupleImg").src = media.couplePhoto || "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80";

  $("#dayVal").textContent = String(weddingAt.getDate()).padStart(2, "0");
  $("#monthVal").textContent = String(weddingAt.getMonth() + 1).padStart(2, "0");
  $("#yearVal").textContent = String(weddingAt.getFullYear()).slice(-2);
  $("#dateSubLine").textContent = (ev.fullDate || "") + " · " + (ev.venueName || "");

  $("#mapBtn").href = ev.mapLink || "#";
  var fmt = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var endAt = new Date(weddingAt.getTime() + 4 * 3600000);
  $("#calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(groom + " & " + bride + " — Nikah") +
    "&dates=" + fmt(weddingAt) + "/" + fmt(endAt) +
    "&location=" + encodeURIComponent((ev.venueName || "") + (ev.city ? ", " + ev.city : ""));

  var stack = $("#schedCards");
  schedule.forEach(function (it) {
    var c = document.createElement("div"); c.className = "tile-card";
    c.innerHTML = '<b></b><span></span>';
    c.querySelector("b").textContent = it.title || "";
    c.querySelector("span").textContent = (it.time || "") + (it.place ? " · " + it.place : "");
    stack.appendChild(c);
  });

  $("#footMono").textContent = groom.charAt(0) + " · " + bride.charAt(0);
  $("#footClosing").textContent = couple.closingText || "";

  /* Golden Petals */
  var pf = $("#petals");
  for (var i = 0; i < 14; i++) {
    var sp = document.createElement("span");
    var sz = 6 + (i % 4) * 3;
    sp.style.width = sz + "px";
    sp.style.height = sz + "px";
    sp.style.left = (i * 7 + 3) % 98 + "%";
    sp.style.animationDuration = (9 + (i % 5) * 2) + "s";
    sp.style.animationDelay = "-" + (i * 1.3) + "s";
    pf.appendChild(sp);
  }

  function updateCd() {
    var diff = Math.max(0, weddingAt.getTime() - Date.now());
    $("#cdDays").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    $("#cdHours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    $("#cdMins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    $("#cdSecs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  updateCd(); setInterval(updateCd, 1000);

  var bgm = $("#bgmAudio"), bgmBtn = $("#bgmBtn");
  if (media.bgMusic) bgm.src = media.bgMusic;
  bgmBtn.addEventListener("click", function () {
    if (bgm.paused) { bgm.play().catch(function () {}); bgmBtn.textContent = "♫"; }
    else { bgm.pause(); bgmBtn.textContent = "♪"; }
  });

  $("#openBtn").addEventListener("click", function () {
    $("#landing").classList.add("gone");
    document.documentElement.classList.remove("covered");
    if (media.bgMusic) { bgmBtn.hidden = false; bgm.play().then(function () { bgmBtn.textContent = "♫"; }).catch(function () {}); }
  });

  var revs = [].slice.call(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revs.forEach(function (el) { io.observe(el); });
  } else { revs.forEach(function (el) { el.classList.add("on"); }); }

  var LS = "acuriqs_std08_wishes_v1";
  function readWishes() {
    try { var r = localStorage.getItem(LS); if (r) return JSON.parse(r); } catch (e) {}
    return [{ id: "1", name: "Zoya & Tariq", msg: "May your marriage always bloom with affection and mercy." }];
  }
  function renderWishes() {
    var list = $("#wishList"); list.textContent = "";
    readWishes().forEach(function (w) {
      var d = document.createElement("div"); d.className = "wish-item";
      d.innerHTML = '<b></b><p></p>';
      d.querySelector("b").textContent = w.name;
      d.querySelector("p").textContent = "“" + w.msg + "”";
      list.appendChild(d);
    });
  }
  $("#wishForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#wisherName").value.trim(), m = $("#wisherMsg").value.trim();
    if (!n || !m) { showToast("Please fill your name and wish."); return; }
    var all = readWishes(); all.unshift({ id: String(Date.now()), name: n, msg: m });
    try { localStorage.setItem(LS, JSON.stringify(all)); } catch (e) {}
    $("#wisherName").value = ""; $("#wisherMsg").value = "";
    renderWishes(); showToast("Blessing saved!");
  });
  renderWishes();
})();
