---
layout: page
nav_order: 5
title: Advice
permalink: /advice/
description: Advice from students who took MECH230 in previous semesters.
---

# Advice From Previous MECH230 Students

At the end of each semester, students answer one question: *what advice would you give students taking this course next semester?* Here is everything they wrote, anonymously and in their own words.

{% assign semesters = site.data.advice | map: "semester" | uniq | reverse %}
<div class="advice-toolbar" role="group" aria-label="Filter by semester">
  <button type="button" class="advice-chip is-active" data-sem="all">All</button>
  {%- for s in semesters %}
  <button type="button" class="advice-chip" data-sem="{{ s }}">{{ s }}</button>
  {%- endfor %}
  <button type="button" class="btn btn-outline advice-shuffle" id="advice-shuffle">Shuffle</button>
</div>
<p class="advice-count" id="advice-count" aria-live="polite"></p>

<div class="advice-feed" id="advice-feed">
{%- for s in semesters %}
{%- for a in site.data.advice %}
{%- if a.semester == s %}
  <figure class="advice-card" data-sem="{{ a.semester }}">
    <blockquote>{{ a.text | escape }}</blockquote>
    <figcaption>{{ a.semester }}</figcaption>
  </figure>
{%- endif %}
{%- endfor %}
{%- endfor %}
</div>

<script>
(function () {
  var feed = document.getElementById('advice-feed');
  var cards = Array.prototype.slice.call(feed.children);
  var chips = document.querySelectorAll('.advice-chip');
  var count = document.getElementById('advice-count');
  function show(sem) {
    var n = 0;
    cards.forEach(function (c) {
      var on = sem === 'all' || c.getAttribute('data-sem') === sem;
      c.hidden = !on;
      if (on) n++;
    });
    count.textContent = n + (n === 1 ? ' response' : ' responses') + (sem === 'all' ? ' from ' + (chips.length - 1) + ' semesters' : ' from ' + sem);
    chips.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-sem') === sem); });
  }
  chips.forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-sem')); });
  });
  document.getElementById('advice-shuffle').addEventListener('click', function () {
    for (var i = cards.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = cards[i]; cards[i] = cards[j]; cards[j] = t;
    }
    cards.forEach(function (c) { feed.appendChild(c); });
  });
  show('all');
})();
</script>
