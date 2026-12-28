(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  const { couple, event, schedule, media, contact } = cfg;

  // Populate document title & couple details
  document.title = couple.bride + " & " + couple.groom + " | Wedding Invitation";
  document.getElementById("curtainInitials").textContent = couple.initials;
  document.getElementById("coupleInitials").textContent = couple.initials;
  document.getElementById("brideName").textContent = couple.bride;
  document.getElementById("groomName").textContent = couple.groom;
  document.getElementById("coupleTagline").textContent = couple.tagline;
  document.getElementById("parentsText").textContent = couple.parentsText;

  // Populate event & venue details
  document.getElementById("heroDate").textContent = event.displayDate;
  document.getElementById("heroCity").textContent = event.city;
  document.getElementById("venueName").textContent = event.venueName;
  document.getElementById("venueCity").textContent = event.city;
  document.getElementById("eventDate").textContent = event.displayDate;
  document.getElementById("eventTime").textContent = event.time;
  document.getElementById("mapLinkBtn").href = event.mapLink || "#";

  // Populate schedule items
  const scheduleList = document.getElementById("scheduleList");
  scheduleList.innerHTML = "";
  (schedule || []).forEach(function (item) {
    const row = document.createElement("div");
    row.className = "schedule-item";

    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "schedule-title";
    title.textContent = item.title;

    const place = document.createElement("p");
    place.className = "schedule-place";
    place.textContent = item.place;

    info.appendChild(title);
    info.appendChild(place);

    const time = document.createElement("span");
    time.className = "schedule-time";
    time.textContent = item.time;

    row.appendChild(info);
    row.appendChild(time);
    scheduleList.appendChild(row);
  });

  // Populate WhatsApp RSVP link
  const rsvpBtn = document.getElementById("rsvpBtn");
  const rsvpMsg = encodeURIComponent(
    "Hello! I am delighted to RSVP for the wedding of " +
      couple.bride +
      " & " +
      couple.groom +
      " on " +
      event.displayDate +
      "."
  );
  rsvpBtn.href = "https://wa.me/" + contact.rsvpPhone + "?text=" + rsvpMsg;

  // Lightweight opening curtain animation
  const curtain = document.getElementById("introCurtain");
  let curtainOpened = false;

  function openCurtain() {
    if (curtainOpened || !curtain) return;
    curtainOpened = true;
    curtain.classList.add("is-opening");
    setTimeout(function () {
      curtain.classList.add("is-done");
    }, 1150);
  }

  if (curtain) {
    curtain.addEventListener("click", openCurtain);
    setTimeout(openCurtain, 650);
  }

  // Optional background music toggle if bgMusic path is provided
  const musicToggle = document.getElementById("musicToggle");
  if (media && media.bgMusic) {
    const audio = new Audio(media.bgMusic);
    audio.loop = true;
    let isPlaying = false;
    musicToggle.hidden = false;

    musicToggle.addEventListener("click", function () {
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
        musicToggle.textContent = "♫ Music: Off";
      } else {
        audio
          .play()
          .then(function () {
            isPlaying = true;
            musicToggle.textContent = "♫ Music: On";
          })
          .catch(function () {
            isPlaying = false;
          });
      }
    });
  }

  // Subtle scroll fade-in animations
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
      { threshold: 0.12 }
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

  // Live countdown timer
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minutesEl = document.getElementById("cdMinutes");
  const secondsEl = document.getElementById("cdSeconds");
  const statusEl = document.getElementById("countdownStatus");
  const countdownGrid = document.getElementById("countdownGrid");
  const targetMs = new Date(event.date).getTime();

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function updateCountdown() {
    if (Number.isNaN(targetMs)) return;
    const diff = targetMs - Date.now();

    if (diff <= 0) {
      countdownGrid.hidden = true;
      statusEl.hidden = false;
      statusEl.textContent = "The wedding celebration has begun!";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
