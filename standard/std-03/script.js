(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;
  const { couple, event, schedule, contact } = cfg;

  document.title = couple.bride + " & " + couple.groom + " | Wedding Invitation";
  document.getElementById("coupleInitials").textContent = couple.initials;
  document.getElementById("brideName").textContent = couple.bride;
  document.getElementById("groomName").textContent = couple.groom;
  document.getElementById("coupleTagline").textContent = couple.tagline;
  document.getElementById("parentsText").textContent = couple.parentsText;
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
