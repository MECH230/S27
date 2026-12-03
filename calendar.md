---
layout: page
title: Calendar
nav_exclude: false 
# nav_order: 2
# parent: none
permalink: /calendar/
description: Listing of course modules and topics.
---

# Calendar

<div class="cal-tabs" role="tablist">
  <button type="button" role="tab" class="cal-tab" id="tab-lectures" aria-controls="panel-lectures" aria-selected="true">Lectures</button>
  <button type="button" role="tab" class="cal-tab" id="tab-homework" aria-controls="panel-homework" aria-selected="false">Homework</button>
</div>

<div id="panel-lectures" role="tabpanel" aria-labelledby="tab-lectures">
<div class="cal-toolbar">
  <button type="button" class="btn btn-primary" id="jump-week">Jump to this week</button>
  <span id="jump-note" class="cal-note"></span>
</div>
<div class="table-wrapper">
<table class="calendar-table">
  <thead>
    <tr>
      <th>Week</th>
      <th>Date</th>
      <th>Lecture</th>
      <th>Problem Sets</th>
      <th>Discussion Section</th>
    </tr>
  </thead>
  <tbody>
{%- for module in site.modules %}
  {%- assign days = module.contents | group_by: "date" %}
  {%- for day in days %}
    <tr class="{% if forloop.first %}week-start{% endif %}" data-week="{{ module.title | remove: 'Week ' }}" data-date="{{ day.name | date: '%Y-%m-%d' }}"{% if forloop.first %} id="week-{{ module.title | remove: 'Week ' }}"{% endif %}>
      <td class="cal-week">{% if forloop.first %}{{ module.title | remove: "Week " }}{% endif %}</td>
      <td class="cal-date">{{ day.name | date: "%a %b %-d" }}</td>
      <td>
      {%- for entry in day.items %}{% for item in entry.items %}
        {%- if item.type == 'lecture' %}{% for topic in item.topics %}<div>{{ topic | markdownify | remove: "<p>" | remove: "</p>" | strip }}</div>{% endfor %}
        {%- elsif item.type == 'exam' %}<span class="label label-red">EXAM</span> {{ item.title }}
        {%- elsif item.type == 'holiday' %}<span class="label">HOLIDAY</span> {{ item.title }}
        {%- endif %}
      {%- endfor %}{% endfor %}
      </td>
      <td>
      {%- for entry in day.items %}{% for item in entry.items %}
        {%- if item.type == 'problem_set' %}<div><a href="{{ item.link }}">{{ item.title }}</a>{% if item.solution_link %}, <a href="{{ item.solution_link }}">Solution</a>{% endif %}</div>{% endif %}
      {%- endfor %}{% endfor %}
      </td>
      <td>
      {%- for entry in day.items %}{% for item in entry.items %}
        {%- if item.type == 'exercise' %}{% for topic in item.topics %}<div>{{ topic | markdownify | remove: "<p>" | remove: "</p>" | strip }}</div>{% endfor %}{% endif %}
      {%- endfor %}{% endfor %}
      </td>
    </tr>
  {%- endfor %}
{%- endfor %}
  </tbody>
</table>
</div>
</div>

<div id="panel-homework" role="tabpanel" aria-labelledby="tab-homework" hidden>
<p class="cal-note">All homework is posted on and submitted through <a href="https://www.gradescope.com/courses/1350939">Gradescope</a>.</p>
<div class="table-wrapper">
<table class="calendar-table homework-table">
  <thead>
    <tr>
      <th>Homework</th>
      <th>Title</th>
      <th>Released</th>
      <th>Due</th>
      <th>Work</th>
    </tr>
  </thead>
  <tbody>
{%- for hw in site.data.homework %}
    <tr>
      <td class="cal-week">HW{{ hw.number }}</td>
      <td>{{ hw.title }}</td>
      <td class="cal-date">{% if hw.released %}{{ hw.released | date: "%a %b %-d" }}{% else %}TBD{% endif %}</td>
      <td class="cal-date">{% if hw.due %}{{ hw.due | date: "%a %b %-d" }}{% else %}TBD{% endif %}</td>
      <td>{{ hw.work }}</td>
    </tr>
{%- endfor %}
  </tbody>
</table>
</div>
</div>

<script>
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
</script>
