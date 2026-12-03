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

<div class="table-wrapper">
<table class="calendar-table">
  <thead>
    <tr>
      <th>Week</th>
      <th>Date</th>
      <th>Lecture</th>
      <th>Discussion Section</th>
      <th>Problem Sets</th>
    </tr>
  </thead>
  <tbody>
{%- for module in site.modules %}
  {%- assign days = module.contents | group_by: "date" %}
  {%- for day in days %}
    <tr class="{% if forloop.first %}week-start{% endif %}">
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
        {%- if item.type == 'exercise' %}{% for topic in item.topics %}<div>{{ topic | markdownify | remove: "<p>" | remove: "</p>" | strip }}</div>{% endfor %}{% endif %}
      {%- endfor %}{% endfor %}
      </td>
      <td>
      {%- for entry in day.items %}{% for item in entry.items %}
        {%- if item.type == 'problem_set' %}<div><a href="{{ item.link }}">{{ item.title }}</a>{% if item.solution_link %}, <a href="{{ item.solution_link }}">Solution</a>{% endif %}</div>{% endif %}
      {%- endfor %}{% endfor %}
      </td>
    </tr>
  {%- endfor %}
{%- endfor %}
  </tbody>
</table>
</div>
