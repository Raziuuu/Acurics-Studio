(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  const { couple, event, schedule, media } = cfg;
  const bride = (couple && couple.bride) || "Bride";
  const groom = (couple && couple.groom) || "Groom";
  const initials = (couple && couple.initials) || bride.charAt(0) + " & " + groom.charAt(0);
  const coupleDisplay = bride + " & " + groom;

  // Populate document metadata and couple copy
  document.title = coupleDisplay + " — Wedding Invitation";
  document.getElementById("envelopeTitle").textContent = coupleDisplay;
  document.getElementById("envelopeInitials").textContent = initials;
  document.getElementById("coupleInitials").textContent = initials;
  document.getElementById("brideName").textContent = bride;
  document.getElementById("groomName").textContent = groom;
  document.getElementById("coupleTagline").textContent = (couple && couple.tagline) || "";
  document.getElementById("parentsText").textContent = (couple && couple.parentsText) || "";

  // Populate event & venue details with empty/invalid link guards
  document.getElementById("heroDate").textContent = (event && event.displayDate) || "";
  document.getElementById("heroCity").textContent = (event && event.city) || "";
  document.getElementById("venueName").textContent = (event && event.venueName) || "Venue To Be Announced";
  document.getElementById("venueCity").textContent = (event && event.city) || "";
  document.getElementById("eventDate").textContent = (event && event.displayDate) || "TBA";
  document.getElementById("eventTime").textContent = (event && event.time) || "TBA";

  const mapBtn = document.getElementById("mapLinkBtn");
  if (event && event.mapLink) {
    mapBtn.href = event.mapLink;
    mapBtn.removeAttribute("aria-disabled");
  } else {
    mapBtn.removeAttribute("href");
    mapBtn.setAttribute("aria-disabled", "true");
    mapBtn.textContent = "Venue Map Coming Soon";
  }

  // Populate schedule items with empty-state handling
  const scheduleList = document.getElementById("scheduleList");
  scheduleList.innerHTML = "";
  const items = Array.isArray(schedule) ? schedule : [];

  if (items.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-state";
    emptyMsg.textContent = "Ceremony schedule will be announced shortly.";
    scheduleList.appendChild(emptyMsg);
  } else {
    items.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "schedule-item";

      const info = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "schedule-title";
      title.textContent = item.title || "Celebration";

      const place = document.createElement("p");
      place.className = "schedule-place";
      place.textContent = item.place || "";

      info.appendChild(title);
      info.appendChild(place);

      const time = document.createElement("span");
      time.className = "schedule-time";
      time.textContent = item.time || "TBA";

      row.appendChild(info);
      row.appendChild(time);
      scheduleList.appendChild(row);
    });
  }

  // Lightweight envelope opening animation (auto-opens cleanly or on tap/Enter/Space)
  const overlay = document.getElementById("envelopeOverlay");
  const openBtn = document.getElementById("openEnvelopeBtn");
  const replayBtn = document.getElementById("replayBtn");
  let isOpened = false;
  let autoOpenTimer = null;

  function openEnvelope() {
    if (isOpened || !overlay) return;
    isOpened = true;
    if (autoOpenTimer) clearTimeout(autoOpenTimer);
    overlay.classList.add("is-opening");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
  }

  function replayEnvelope() {
    if (!overlay) return;
    if (autoOpenTimer) clearTimeout(autoOpenTimer);
    isOpened = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.classList.add("is-locked");
    overlay.setAttribute("aria-hidden", "false");
    overlay.classList.remove("is-opening");
    if (openBtn) openBtn.focus();
    autoOpenTimer = setTimeout(openEnvelope, 1400);
  }

  if (openBtn) {
    openBtn.addEventListener("click", openEnvelope);
  }
  if (replayBtn) {
    replayBtn.addEventListener("click", replayEnvelope);
  }
  if (overlay) {
    autoOpenTimer = setTimeout(openEnvelope, 1100);
  } else {
    document.body.classList.remove("is-locked");
  }

  // Optional background music toggle if media.bgMusic is configured
  const musicToggle = document.getElementById("musicToggle");
  if (media && media.bgMusic && musicToggle) {
    const audio = new Audio(media.bgMusic);
    audio.loop = true;
    let isPlaying = false;
    musicToggle.hidden = false;

    musicToggle.addEventListener("click", function () {
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
        musicToggle.setAttribute("aria-pressed", "false");
        musicToggle.textContent = "Music: Off";
      } else {
        audio
          .play()
          .then(function () {
            isPlaying = true;
            musicToggle.setAttribute("aria-pressed", "true");
            musicToggle.textContent = "Music: On";
          })
          .catch(function () {
            isPlaying = false;
            musicToggle.setAttribute("aria-pressed", "false");
          });
      }
    });
  }

  // Scroll fade-in animations
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Live countdown timer with invalid/passed state handling
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minutesEl = document.getElementById("cdMinutes");
  const secondsEl = document.getElementById("cdSeconds");
  const statusEl = document.getElementById("countdownStatus");
  const countdownGrid = document.getElementById("countdownGrid");
  const targetMs = event && event.date ? new Date(event.date).getTime() : NaN;

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function updateCountdown() {
    if (Number.isNaN(targetMs)) {
      countdownGrid.hidden = true;
      statusEl.hidden = false;
      statusEl.classList.add("is-error");
      statusEl.textContent = "Wedding date is being finalized.";
      return;
    }

    const diff = targetMs - Date.now();
    if (diff <= 0) {
      countdownGrid.hidden = true;
      statusEl.hidden = false;
      statusEl.classList.remove("is-error");
      statusEl.textContent = "The wedding celebration has begun!";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    daysEl.textContent = pad(Math.floor(totalSeconds / 86400));
    hoursEl.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    minutesEl.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    secondsEl.textContent = pad(totalSeconds % 60);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
