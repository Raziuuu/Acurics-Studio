(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;
  const { couple, event, schedule, media, contact } = cfg;

  document.title = couple.bride + " & " + couple.groom + " | Wedding Invitation";
  document.getElementById("coupleInitials").textContent = couple.initials;
  document.getElementById("brideName").textContent = couple.bride;
  document.getElementById("groomName").textContent = couple.groom;
  document.getElementById("coupleTagline").textContent = couple.tagline;
  document.getElementById("parentsText").textContent = couple.parentsText;
  document.getElementById("videoInitials").textContent = couple.initials;
  document.getElementById("videoBride").textContent = couple.bride;
  document.getElementById("videoGroom").textContent = couple.groom;
  document.getElementById("videoTagline").textContent = couple.tagline;
  document.getElementById("eventDate").textContent = event.displayDate;
  document.getElementById("eventTime").textContent = event.time;
  document.getElementById("venueInfo").textContent = event.venueName + " • " + event.city;
  document.getElementById("mapLinkBtn").href = event.mapLink || "#";

  const rsvpMsg = encodeURIComponent(
    "Hello! Confirming RSVP for " + couple.bride + " & " + couple.groom + " (" + event.displayDate + ")."
  );
  document.getElementById("rsvpBtn").href = "https://wa.me/" + contact.rsvpPhone + "?text=" + rsvpMsg;

  const list = document.getElementById("scheduleList");
  (schedule || []).forEach(function (item) {
    const row = document.createElement("div");
    row.className = "schedule-row";
    row.innerHTML = "<span><strong>" + item.title + "</strong> · " + item.place + "</span><span>" + item.time + "</span>";
    list.appendChild(row);
  });

  const cover = document.getElementById("coverScreen");
  const openBtn = document.getElementById("openInviteBtn");
  const videoStage = document.getElementById("videoStage");
  const video = document.getElementById("introVideo");
  const overlay = document.getElementById("videoNameOverlay");
  const skipBtn = document.getElementById("skipIntroBtn");
  const mainInvite = document.getElementById("mainInvite");

  video.src = (media && media.introVideo) || "./assets/couple-dance.mp4";
  video.addEventListener("loadeddata", function () { video.classList.add("is-ready"); });
  const bgAudio = media && media.bgMusic ? new Audio(media.bgMusic) : null;
  if (bgAudio) bgAudio.loop = true;

  let done = false;
  function enterMain() {
    if (done) return;
    done = true;
    videoStage.classList.add("is-exiting");
    videoStage.classList.remove("is-active");
    document.body.classList.remove("is-locked");
    mainInvite.classList.add("is-revealed");
    setTimeout(function () { video.pause(); }, 800);
  }

  openBtn.addEventListener("click", function () {
    cover.classList.add("is-fading-out");
    videoStage.classList.add("is-active");
    videoStage.setAttribute("aria-hidden", "false");
    video.muted = Boolean(bgAudio);
    video.play().catch(function () { video.muted = true; video.play().catch(function () {}); });
    if (bgAudio) bgAudio.play().catch(function () {});
    setTimeout(function () { overlay.classList.add("is-visible"); }, 750);
    setTimeout(enterMain, 5000);
  });
  skipBtn.addEventListener("click", enterMain);

  const cdEl = document.getElementById("countdownText");
  const target = new Date(event.date).getTime();
  function tick() {
    const diff = target - Date.now();
    if (Number.isNaN(target) || diff <= 0) {
      cdEl.textContent = "Celebration Day is Here!";
      return;
    }
    const s = Math.floor(diff / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    cdEl.textContent = d + "d : " + h + "h : " + m + "m : " + (s % 60) + "s to go";
  }
  tick();
  setInterval(tick, 1000);
})();
