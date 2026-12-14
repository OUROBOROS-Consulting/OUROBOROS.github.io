---
layout: default
title: Team
permalink: /about/team/
category: About
description: "Meet Apostolos Stamenos, founder of ouroborOS Consulting, and learn about the experience informing the firm's private AI and data work."
---

{% include hero.html
  back_url="/about/"
  back_label="About"
  category="About"
  title="Our Team"
  lede="Meet founder Apostolos Stamenos and the experience behind the work."
  icon="ph ph-fill ph-users-three"
%}

<section class="page-body c-container c-team">
  <ul class="c-team__grid">
    {% for person in site.data.team %}
    <li class="c-card c-card--team c-team__member">
      {% if person.photo %}
      <div class="c-team__portrait">
        <img src="{{ person.photo | relative_url }}" alt="{{ person.photo_alt | default: person.name | escape }}" loading="lazy">
      </div>
      {% endif %}
      <div class="c-team__details">
      <p class="c-team__role">{{ person.role | escape }}</p>
      <h2 class="c-team__name">{{ person.name | escape }}</h2>
      {% if person.credentials %}
      <ul class="c-team__credentials">
        {% for credential in person.credentials %}
        <li class="c-team__credential">{{ credential | escape }}</li>
        {% endfor %}
      </ul>
      {% endif %}
      <div class="c-team__bio">{{ person.bio | markdownify }}</div>
      {% if person.links %}
      <div class="c-team__links">
        {% if person.links.linkedin %}<a href="{{ person.links.linkedin }}" class="c-team__link" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="ph-fill ph-linkedin-logo" aria-hidden="true"></i></a>{% endif %}
        {% if person.links.contact %}<a href="{{ person.links.contact | relative_url }}" class="c-team__link" aria-label="Contact"><i class="ph-fill ph-envelope" aria-hidden="true"></i></a>{% endif %}
      </div>
      {% endif %}
      </div>
    </li>
    {% endfor %}
  </ul>
</section>
