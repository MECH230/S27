(function () {
  // Jump to the week that contains today (weeks start on Monday)
  var rows = Array.prototype.slice.call(document.querySelectorAll("#panel-lectures tr[data-date]"));
  if (!rows.length) return;
  var note = document.getElementById("jump-note");
  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmt(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var monday = new Date(today); monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  var first = parse(rows[0].dataset.date);
  var target = null;
  for (var i = 0; i < rows.length; i++) { if (parse(rows[i].dataset.date) >= monday) { target = rows[i]; break; } }
  if (!target) { target = rows[rows.length - 1]; note.textContent = "Classes have ended; this jumps to the last week."; }
  else if (today < first) { note.textContent = "Classes start " + fmt(first) + "."; }
  var week = target.dataset.week;
  if (today >= first) rows.forEach(function (r) { if (r.dataset.week === week) r.classList.add("this-week"); });
  document.getElementById("jump-week").addEventListener("click", function () {
    document.getElementById("week-" + week).scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
