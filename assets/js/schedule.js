// Highlights the next class day, and tags the week containing today as "This week"
// (no tag on weekends, during breaks, or before the semester starts).
// Runs in the browser from today's date, so it stays correct without a rebuild.
(function () {
  var d = new Date();
  var today = d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");

  var rows = document.querySelectorAll("tr[data-date]:not([data-noclass])");
  var next = null;
  for (var i = 0; i < rows.length; i++) {
    if (rows[i].getAttribute("data-date") >= today) { next = rows[i]; break; }
  }
  if (next) next.classList.add("is-next");

  var current = null;
  var weeks = document.querySelectorAll(".week[data-start]");
  for (var j = 0; j < weeks.length; j++) {
    if (weeks[j].getAttribute("data-start") <= today && today <= weeks[j].getAttribute("data-end")) {
      current = weeks[j];
      current.classList.add("is-current");
      var tag = weeks[j].querySelector(".tag--now");
      if (tag) tag.hidden = false;
      break;
    }
  }

  // "Jump to this week" link; on weekends and breaks it goes to the next class's week.
  // Stays hidden when that is the first week (already at the top) or the semester is over.
  var jump = document.querySelector(".jump");
  var target = current || (next && next.closest(".week"));
  if (jump && target && target !== weeks[0]) {
    jump.href = "#" + target.querySelector("h3").id;
    jump.textContent = current ? "Jump to this week" : "Jump to next class";
    jump.hidden = false;
  }
})();

// Fallback: narrow screens stack the days (main.scss), but if a table still overflows, make a table's scroll box
// focusable (so keyboard users can scroll it with the arrow keys) only while it overflows.
(function () {
  var wraps = document.querySelectorAll(".table-wrap");
  function sync() {
    for (var i = 0; i < wraps.length; i++) {
      if (wraps[i].scrollWidth > wraps[i].clientWidth) wraps[i].setAttribute("tabindex", "0");
      else wraps[i].removeAttribute("tabindex");
    }
  }
  sync();
  window.addEventListener("resize", sync);
})();
