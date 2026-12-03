(function () {
  var tabs = { lectures: document.getElementById("tab-lectures"), homework: document.getElementById("tab-homework") };
  function show(name) {
    if (!tabs[name]) name = "lectures";
    for (var k in tabs) {
      tabs[k].setAttribute("aria-selected", String(k === name));
      document.getElementById("panel-" + k).hidden = k !== name;
    }
  }
  tabs.lectures.addEventListener("click", function () { history.replaceState(null, "", "#lectures"); show("lectures"); });
  tabs.homework.addEventListener("click", function () { history.replaceState(null, "", "#homework"); show("homework"); });
  show(location.hash === "#homework" ? "homework" : "lectures");

  // Jump to the week that contains today (weeks start on Monday)
  var rows = Array.prototype.slice.call(document.querySelectorAll("#panel-lectures tr[data-date]"));
  var note = document.getElementById("jump-note");
  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmt(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var monday = new Date(today); monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  var target = null;
  for (var i = 0; i < rows.length; i++) { if (parse(rows[i].dataset.date) >= monday) { target = rows[i]; break; } }
  var first = parse(rows[0].dataset.date);
  if (!target) { target = rows[rows.length - 1]; note.textContent = "Classes have ended; showing the last week."; }
  else if (today < first) { note.textContent = "Classes start " + fmt(first) + "."; }
  var week = target.dataset.week;
  rows.forEach(function (r) { if (r.dataset.week === week && today >= first) r.classList.add("this-week"); });
  document.getElementById("jump-week").addEventListener("click", function () {
    show("lectures");
    document.getElementById("week-" + week).scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
