(function () {
  // Opening hours in Vienna time. [day]: [openMinutes, closeMinutes]
  var HOURS = {
    1: [8 * 60 + 15, 16 * 60],
    2: [8 * 60 + 15, 14 * 60],
    3: [8 * 60 + 15, 16 * 60],
    4: [13 * 60, 18 * 60]
  };
  var DAY_NAMES = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

  function viennaNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Vienna", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(map.weekday);
      return { day: wd, minutes: (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function fmt(m) {
    var h = Math.floor(m / 60), mm = m % 60;
    return (h < 10 ? "0" : "") + h + ":" + (mm < 10 ? "0" : "") + mm;
  }

  function nextOpening(day, minutes) {
    for (var i = 0; i < 8; i++) {
      var d = (day + i) % 7;
      var h = HOURS[d];
      if (h && (i > 0 || minutes < h[0])) {
        var when = i === 0 ? "heute" : i === 1 ? "morgen" : DAY_NAMES[d];
        return when + " ab " + fmt(h[0]) + " Uhr";
      }
    }
    return "";
  }

  var now = viennaNow();
  document.querySelectorAll('.hours tr[data-day="' + now.day + '"]').forEach(function (r) { r.classList.add("today"); });

  var pill = document.getElementById("status-pill");
  var text = document.getElementById("status-text");
  if (pill && text) {
    var h = HOURS[now.day];
    if (h && now.minutes >= h[0] && now.minutes < h[1]) {
      pill.classList.add("open");
      text.textContent = "Jetzt geöffnet · bis " + fmt(h[1]) + " Uhr";
    } else if (now.day === 5) {
      text.textContent = "Heute Termine nach Vereinbarung";
    } else {
      pill.classList.add("closed");
      text.textContent = "Geschlossen · wieder " + nextOpening(now.day, now.minutes);
    }
  }

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  // Header border on scroll
  var header = document.querySelector(".site-header");
  window.addEventListener("scroll", function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  // Reveal on scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
