/* Dusty Rose Tulip Engine */
(function () {
  "use strict";
  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  var media = cfg.media || {};

  var groom = couple.groom || "Faris";
  var bride = couple.bride || "Safa";
  var weddingAt = new Date(ev.date || "2027-11-14T17:00:00+05:30");
  var $ = function (s) { return document.querySelector(s); };
  function showToast(m) {
    var t = $("#toast"); t.textContent = m; t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2800);
  }

  document.title = groom + " & " + bride + " – Wedding Reception";
  $("#coverNames").textContent = groom + " & " + bride;
  $("#heroArabic").textContent = couple.arabicLine || "وَخَلَقْنَاكُمْ أَزْوَاجًا";
  $("#heroTrans").textContent = couple.arabicTrans || "";
  $("#heroRef").textContent = couple.verseRef || "";
  $("#heroTagline").textContent = couple.tagline || "";
  $("#heroGroom").textContent = groom;
  $("#heroBride").textContent = bride;
  $("#heroDate").textContent = ev.displayDate || "";
  $("#heroTime").textContent = ev.time || "";
  $("#heroPlace").textContent = (ev.venueName || "") + (ev.city ? ", " + ev.city : "");
  $("#famGroom").textContent = couple.groomParents || "";
  $("#famBride").textContent = couple.brideParents || "";
  $("#footInitials").textContent = groom.charAt(0) + " · " + bride.charAt(0);

  var sg = $("#schedGrid");
  schedule.forEach(function (it) {
    var c = document.createElement("div"); c.className = "card-box";
    c.innerHTML = '<b></b><div></div>';
    c.querySelector("b").textContent = it.title || "";
    c.querySelector("div").textContent = (it.time || "") + (it.place ? " · " + it.place : "");
    sg.appendChild(c);
  });

  $("#mapBtn").href = ev.mapLink || "#";
  var fmt = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var endAt = new Date(weddingAt.getTime() + 4 * 3600000);
  $("#calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(groom + " & " + bride + " — Reception") + "&dates=" + fmt(weddingAt) + "/" + fmt(endAt) +
    "&location=" + encodeURIComponent((ev.venueName || "") + (ev.city ? ", " + ev.city : ""));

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

  $("#cover").addEventListener("click", function () {
    $("#cover").classList.add("gone");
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

  var LS = "acuriqs_std05_wishes_v1";
  function readWishes() {
    try { var r = localStorage.getItem(LS); if (r) return JSON.parse(r); } catch (e) {}
    return [{ id: "1", name: "Mariam & Yusuf", msg: "Sending warm prayers and congratulations on your reception!" }];
  }
  function renderWishes() {
    var list = $("#wishList"); list.textContent = "";
    readWishes().forEach(function (w) {
      var d = document.createElement("div"); d.className = "wish-card";
      d.innerHTML = '<b style="color:var(--gold)"></b><p style="font-style:italic;margin-top:4px"></p>';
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
