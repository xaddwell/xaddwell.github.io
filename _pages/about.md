---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% assign profile = site.data.profile %}

<div class="home-hero card" id="about">
  <div class="home-hero__intro">
    <h1>{{ profile.profile.name }}</h1>
    <div class="home-hero__bio">
      {% for paragraph in profile.profile.bio %}
      <div class="bio-item" data-i18n="bio.{{ forloop.index0 }}" data-block="1">{{ paragraph | replace: "__WECHAT_IMAGE__", profile.site.wechat_image | markdownify }}</div>
      {% endfor %}
    </div>
  </div>
</div>

<section class="profile-section card" id="research">
  <h2><i class="fas fa-flask"></i><span data-i18n="ui.headings.research">AI Risk Measurement and Mitigation</span></h2>
  {% for area in profile.research_areas %}
  {% assign area_index = forloop.index0 %}
  <div class="topic-group">
    <h3><span data-i18n="research.{{ area_index }}.title">{{ area.title }}</span></h3>
    <ul class="topic-list">
      {% for item in area.items %}
      <li>
        <strong data-i18n="research.{{ area_index }}.items.{{ forloop.index0 }}">{{ item.label }}</strong>
        {% for link in item.links %}
          {% if link.url != "" %}
          <a class="chip" href="{{ link.url }}">{{ link.text }}</a>
          {% else %}
          <span class="chip chip--muted">{{ link.text }}</span>
          {% endif %}
        {% endfor %}
      </li>
      {% endfor %}
    </ul>
  </div>
  {% endfor %}
</section>

<section class="profile-section card" id="news">
  <h2><i class="fas fa-newspaper"></i><span data-i18n="ui.headings.news">News</span></h2>
  <ul class="timeline-list">
    {% for item in profile.news %}
    <li data-i18n="news.{{ forloop.index0 }}">{{ item | replace: "__REPORT_PDF__", profile.site.report_pdf | markdownify | remove: "<p>" | remove: "</p>" }}</li>
    {% endfor %}
  </ul>
</section>

<section class="profile-section card" id="publications">
  <div class="section-heading">
    <h2><i class="fas fa-book-open"></i><span data-i18n="ui.headings.publications">Selected Publications</span></h2>
    {{ profile.publications_note | markdownify }}
  </div>
  <ol class="publication-list">
    {% for item in profile.publications %}
    {% assign pub_title = item | split: "](" | first | strip | remove_first: "[" %}
    {% assign pub_title_norm = pub_title | downcase | strip %}
    <li>{{ item | replace: "[CCF-A]", '<span class="ccf-badge ccf-a">CCF-A</span>' | replace: "[CCF-B]", '<span class="ccf-badge ccf-b">CCF-B</span>' | replace: "[CCF-C]", '<span class="ccf-badge ccf-c">CCF-C</span>' | replace: "[TH-A]", '<span class="ccf-badge th-a">TH-A</span>' | replace: "[CORE-A*]", '<span class="ccf-badge core-astar">CORE A*</span>' | replace: "[CORE-A]", '<span class="ccf-badge core-a">CORE A</span>' | replace: "**Jiahao Chen**$^\star$[PL]", '<span class="name-pl" data-tip="Project Lead" title="Project Lead"><strong>Jiahao Chen</strong><sup class="name-pl__star">&#8902;</sup><sup class="name-pl__role">PL</sup></span>' | replace: "[Code](", '[<span class="gh-tag" title="Code"><i class="fab fa-github" aria-hidden="true"></i></span>](' | markdownify | remove: "<p>" | remove: "</p>" }}{% include cite-button.html title=pub_title %}</li>
    {% endfor %}
  </ol>

  {% if profile.preprints and profile.preprints.size > 0 %}
  <details class="preprint-box">
    <summary>
      <i class="fas fa-chevron-right" aria-hidden="true"></i>
      <span data-i18n="ui.headings.preprints">Preprints under review</span>
      <span class="chip chip--muted">{{ profile.preprints.size }}</span>
    </summary>
    <ol class="publication-list publication-list--preprints">
      {% for item in profile.preprints %}
      {% assign pre_title = item | split: "](" | first | strip | remove_first: "[" %}
      <li>{{ item | markdownify | remove: "<p>" | remove: "</p>" }}{% include cite-button.html title=pre_title %}</li>
      {% endfor %}
    </ol>
  </details>
  {% endif %}
</section>

<div class="compact-grid">
  <section class="profile-section profile-section--compact card" id="honors">
    <h2><i class="fas fa-trophy"></i><span data-i18n="ui.headings.honors">Honors and Awards</span></h2>
    <ul class="simple-list">
      {% for item in profile.honors %}
      <li data-i18n="honors.{{ forloop.index0 }}">{{ item | markdownify | remove: "<p>" | remove: "</p>" }}</li>
      {% endfor %}
    </ul>
  </section>

  <section class="profile-section profile-section--compact card" id="educations">
    <h2><i class="fas fa-graduation-cap"></i><span data-i18n="ui.headings.education">Educations</span></h2>
    <ul class="simple-list">
      {% for item in profile.education %}
      <li data-i18n="education.{{ forloop.index0 }}">{{ item | markdownify | remove: "<p>" | remove: "</p>" }}</li>
      {% endfor %}
    </ul>
  </section>

  <section class="profile-section profile-section--compact card" id="service">
    <h2><i class="fas fa-users"></i><span data-i18n="ui.headings.service">Service</span></h2>
    <ul class="simple-list">
      {% for item in profile.service %}
      <li data-i18n="service.{{ forloop.index0 }}">{{ item | markdownify | remove: "<p>" | remove: "</p>" }}</li>
      {% endfor %}
    </ul>
  </section>

  <section class="profile-section profile-section--compact card" id="internships">
    <h2><i class="fas fa-briefcase"></i><span data-i18n="ui.headings.internships">Internships</span></h2>
    <ul class="simple-list">
      {% for item in profile.internships %}
      <li data-i18n="internships.{{ forloop.index0 }}">{{ item | markdownify | remove: "<p>" | remove: "</p>" }}</li>
      {% endfor %}
    </ul>
  </section>
</div>

<div id="cite-modal" class="cite-modal" hidden>
  <div class="cite-modal__box">
    <div class="cite-modal__head">
      <strong>BibTeX</strong>
      <button type="button" class="cite-modal__close" aria-label="Close"><i class="fas fa-times" aria-hidden="true"></i></button>
    </div>
    <textarea id="cite-modal-text" readonly spellcheck="false"></textarea>
  </div>
</div>
