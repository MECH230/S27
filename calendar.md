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

<div id="panel-lectures">
<div class="cal-toolbar">
  <button type="button" class="btn btn-primary" id="jump-week">Jump to this week</button>
  <span id="jump-note" class="cal-note"></span>
</div>
<p class="cal-note">All homework is posted on and submitted through <a href="https://www.gradescope.com/courses/1350939">Gradescope</a>.</p>
<div class="table-wrapper">
<table class="calendar-table">
  <thead>
    <tr>
      <th>Week</th>
      <th>Date</th>
      <th>Lecture</th>
      <th>Problem Sets</th>
      <th>Homework</th>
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
      {%- assign today_key = day.name | date: "%Y-%m-%d" %}
      {%- for hw in site.data.homework %}
        {%- assign rel = hw.released | date: "%Y-%m-%d" %}
        {%- assign due = hw.due | date: "%Y-%m-%d" %}
        {%- if rel == today_key %}<div><span class="label label-red">POSTED</span> HW{{ hw.number }} - {{ hw.title }} <span class="cal-sub">({% if hw.due %}due {{ hw.due | date: "%a %b %-d" }}{% else %}due TBD{% endif %}{% if hw.work contains "pairs" %}; pairs allowed{% endif %})</span></div>{% endif %}
        {%- if hw.due and due == today_key %}<div><span class="label label-red">DUE</span> HW{{ hw.number }} - {{ hw.title }}</div>{% endif %}
      {%- endfor %}
      </td>
    </tr>
  {%- endfor %}
{%- endfor %}
  </tbody>
</table>
</div>
</div>

<script src="{{ '/assets/js/calendar.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
