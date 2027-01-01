/* Emerald Palace Gold Engine */
(function () {
  "use strict";
  var cfg = window.INVITATION_CONFIG || {};
  var couple = cfg.couple || {};
  var ev = cfg.event || {};
  var schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  var media = cfg.media || {};

  var groom = couple.groom || "Sufiyan";
  var bride = couple.bride || "Nyla";
  var weddingAt = new Date(ev.date || "2027-07-18T11:00:00+05:30");

  var $ = function (s) { return document.querySelector(s); };
  function showToast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 2800);
  }

  document.title = groom + " & " + bride + " — Wedding Invitation";
  $("#landArabic").textContent = couple.arabicLine || "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  $("#landEyebrow").textContent = couple.eyebrow || "WITH THE BLESSINGS OF ALMIGHTY ALLAH";
  $("#landGroom").textContent = groom;
  $("#landBride").textContent = bride;
  $("#landDate").textContent = ev.displayDate || "";
  $("#landVenue").textContent = (ev.venueName || "") + (ev.city ? ", " + ev.city : "");

  $("#heroGroom").textContent = groom;
  $("#heroBride").textContent = bride;
  $("#heroDate").textContent = ev.displayDate || "";
  $("#heroImg").src = media.heroPhoto || "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80";

  $("#inviteTagline").textContent = couple.tagline || "";
  $("#groomFamily").textContent = couple.groomParents || "";
  $("#brideFamily").textContent = couple.brideParents || "";
  $("#footMono").textContent = couple.initials || (groom.charAt(0) + " & " + bride.charAt(0));
  $("#footDate").textContent = ev.fullDate || ev.displayDate || "";

  var grid = $("#scheduleGrid");
  schedule.forEach(function (item) {
    var card = document.createElement("div");
    card.className = "card";
    card.innerHTML = '<h3></h3><div class="meta"></div><p></p>';
    card.querySelector("h3").textContent = item.title || "";
    card.querySelector(".meta").textContent = item.time || "";
    card.querySelector("p").textContent = item.place || "";
    grid.appendChild(card);
  });

  $("#mapBtn").href = ev.mapLink || "#";
  var fmt = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var endAt = new Date(weddingAt.getTime() + 4 * 3600000);
  $("#calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(groom + " & " + bride + " — Wedding") +
    "&dates=" + fmt(weddingAt) + "/" + fmt(endAt) +
    "&location=" + encodeURIComponent((ev.venueName || "") + (ev.city ? ", " + ev.city : ""));

  function updateCd() {
    var diff = weddingAt.getTime() - Date.now();
    var past = diff <= 0;
    var d = Math.abs(diff);
    $("#cdDays").textContent = String(Math.floor(d / 86400000)).padStart(2, "0");
    $("#cdHours").textContent = String(Math.floor((d % 86400000) / 3600000)).padStart(2, "0");
    $("#cdMins").textContent = String(Math.floor((d % 3600000) / 60000)).padStart(2, "0");
    $("#cdSecs").textContent = String(Math.floor((d % 60000) / 1000)).padStart(2, "0");
    if (past) $("#cdHeading").textContent = "Married Since";
  }
  updateCd();
  setInterval(updateCd, 1000);

  var bgm = $("#bgmAudio"), bgmBtn = $("#bgmBtn");
  if (media.bgMusic) { bgm.src = media.bgMusic; }
  bgmBtn.addEventListener("click", function () {
    if (bgm.paused) { bgm.play().catch(function () {}); bgmBtn.textContent = "♫"; }
    else { bgm.pause(); bgmBtn.textContent = "♪"; }
  });

  $("#openInviteBtn").addEventListener("click", function () {
    $("#landing-page").classList.add("hidden");
    document.documentElement.classList.remove("covered");
    if (media.bgMusic) {
      bgmBtn.hidden = false;
      bgm.play().then(function () { bgmBtn.textContent = "♫"; }).catch(function () {});
    }
  });

  var revs = [].slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revs.forEach(function (el) { io.observe(el); });
  } else { revs.forEach(function (el) { el.classList.add("vis"); }); }

  var LS = "acuriqs_std04_wishes_v1";
  function readWishes() {
    try { var r = localStorage.getItem(LS); if (r) return JSON.parse(r); } catch (e) {}
    return [{ id: "1", name: "Hamza & Aisha", msg: "May Allah fill your life together with joy and barakah.", likes: 3 }];
  }
  function renderWishes() {
    var list = $("#wishList");
    list.textContent = "";
    readWishes().forEach(function (w) {
      var c = document.createElement("div");
      c.className = "wish-card";
      c.innerHTML = '<b></b><p></p><div class="wf"><span></span><button class="wlike" type="button">♡ ' + (w.likes || 0) + '</button></div>';
      c.querySelector("b").textContent = w.name;
      c.querySelector("p").textContent = "“" + w.msg + "”";
      c.querySelector(".wf span").textContent = w.time || "Guest Blessing";
      c.querySelector(".wlike").addEventListener("click", function () {
        var all = readWishes();
        all.forEach(function (item) { if (item.id === w.id) item.likes = (item.likes || 0) + 1; });
        try { localStorage.setItem(LS, JSON.stringify(all)); } catch (e) {}
        renderWishes();
      });
      list.appendChild(c);
    });
  }
  $("#wishForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#wisherName").value.trim(), m = $("#wisherMsg").value.trim();
    if (!n || !m) { showToast("Please enter your name and wish."); return; }
    var all = readWishes();
    all.unshift({ id: String(Date.now()), name: n, msg: m, time: new Date().toLocaleDateString("en-GB"), likes: 1 });
    try { localStorage.setItem(LS, JSON.stringify(all)); } catch (e) {}
    $("#wisherName").value = ""; $("#wisherMsg").value = "";
    renderWishes();
    showToast("Blessing saved!");
  });
  renderWishes();
})();
