---
layout: default
title: Services
permalink: /services/
description: "Private AI engineering, AI privacy consulting, data audits, and custom tools for organizations handling confidential data."
---

{% include hero.html
  back_url="/"
  back_label="Home"
  category="Services"
  title="Private AI & Data Privacy"
  lede="Most teams don't know where their data goes once it hits AI. I build private AI, audit data quality, and help you set rules your team can follow."
  icon="ph ph-fill ph-briefcase"
  cta_mode="service"
  cta_url="/intake"
  cta_label="Request a free 20-minute AI privacy call"
%}

<div class="page-body">
  <h2 class="text-s">Start with what you need</h2>
  <div class="c-grid">
    {% for offer in site.data.offers %}
    {% include content-card.html item=offer card_type="offer" card_class="c-card--related" link_label=offer.link_label %}
    {% endfor %}
  </div>

  <section class="page-section">
    <div class="page-section-label">
      <p>Additional services</p>
    </div>
    <div class="page-section-content">
      <h2 class="text-s">Design and education</h2>
      <p>Private AI and data integrity are the firm's priority. Web and graphic design are also available as separate services.</p>
      <ul>
        <li><a href="/services/technology/#build">Explore custom AI builds and data checks</a></li>
        <li><a href="/services/design/">Explore web and graphic design services</a></li>
        <li><a href="/work/design-portfolio/">View the design portfolio</a></li>
        <li><a href="/services/technology/#training">Explore AI privacy training</a></li>
      </ul>
    </div>
  </section>

  <p class="text-s">Want to know what happens on the first call, how project data is handled, or what services cost? Read the consulting FAQ.</p>
</div>
