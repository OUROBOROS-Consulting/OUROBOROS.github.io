# OUROBOROS Consulting

Dark editorial website for [ouroborOS Consulting](https://ouroborosconsulting.org).
Built with Jekyll and a reusable SCSS design system.

## Stack

- Jekyll 4.3
- Liquid templates
- Sass/SCSS
- Plain JavaScript
- YAML data files
- Markdown and HTML content
- GitHub Pages-compatible static output

The site is deployed as static files. The Ruby dependencies provide Jekyll,
feed, and sitemap support; no application server is required.

## Local development

Install Ruby dependencies and run the Jekyll development server:

```bash
bundle install
npm run dev
```

The development script runs Jekyll with live reload. A production build is
available through either of these commands:

```bash
npm run build
bundle exec jekyll build
```

The generated site is written to `_site/`.

To refresh the external-headlines data:

```bash
python3 scripts/fetch_news.py
```

The script uses only the Python standard library and rewrites
`_data/news.yml` from the HTTPS feeds configured in
`_data/news_sources.yml`.

## Architecture

Every rendered page descends from `_layouts/default.html`. Pages declare their
layout in front matter; there is no directory-wide Jekyll `defaults:` block.

### Source layout

```text
index.md                  Homepage
pages/
  about/                  Firm, team, and resume pages
  contact/                Intake and contact pages
  docs/                   Public design-system and developer pages
  projects/               Project hub, case studies, and design portfolio
  resources/              Resource hubs, guides, news, PSAs, and assessment
  services/               Services hub and consulting FAQ
legal/                    Legal, privacy, search, and 404 pages
_layouts/                 Page shells
_includes/                Reusable Liquid components
_data/                    Shared YAML content
_services/                Technology and design service collection
_case_studies/            Case-study collection
_resources/               Resource collection and authored tutorials
_sass/                    Design-system primitives, themes, layouts, and components
assets/                   Images, PDFs, stylesheets, JavaScript, and static vendor files
docs/                     Repository documentation and working notes
scripts/                  Repository maintenance tools
```

| Layout | Purpose |
|---|---|
| `default` | Shared HTML shell and ordinary standalone or hub pages |
| `home` | Landing page assembled from front matter and Jekyll data |
| `article` | Linear Markdown prose inside the article hero and body |
| `sections` | Front-matter-driven page blocks, cards, quotes, data grids, and optional scripts |
| `psa` | PDF embed layout for public-service announcement documents |

Reusable markup is in `_includes/`, while page-specific and component styles
are composed through `_sass/` and `assets/css/main.scss`.

## Collections

Three Jekyll collections are enabled in `_config.yml`:

| Collection | Source | Public URL |
|---|---|---|
| `services` | `_services/` | `/services/:slug/` |
| `resources` | `_resources/` | `/resources/:slug/` |
| `case_studies` | `_case_studies/` | `/work/:slug/` |

Layout is selected by content shape rather than collection membership:

- Continuous prose uses `article`.
- Structured, front-matter-driven pages use `sections`.
- Hub and utility pages use `default`.

Standalone hub and utility pages live in `pages/`; legal, 404, and search pages
live in `legal/`. They use explicit permalinks where a folder name must not
appear in the public URL. Examples include `/about/`, `/resources/`, `/intake/`,
`/privacy/`, and `/assessment/`.

## Data files

Content that is shared across pages or changes independently of layout belongs
in `_data/`:

- `_data/nav.yml` - primary navigation and active-path rules
- `_data/audience.yml`, `availability.yml`, `offers.yml` - homepage and service content
- `_data/team.yml`, `_data/testimonials.yml` - people and social proof
- `_data/tutorials.yml` - tutorial hub cards
- `_data/psas.yml` - public-service announcement downloads
- `_data/news_sources.yml`, `news.yml` - external headline configuration and generated items
- `_data/resources/` and `_data/survival.yml` - public-interest and survival resources

The sections layout can render:

- Markdown body paragraphs
- Raw HTML
- YAML data grids
- BibTeX references
- Lazy-loaded playlist carousels
- Optional private-AI flow markup
- Optional profile or social links

## Design system

Reusable design tokens and styles live in `_sass/`. `_sass/index.scss` forwards
primitives, semantic tokens, identity styles, layouts, and components.
`assets/css/main.scss` is the site-level Sass entry point.

- `_sass/primitives/` - raw spacing, color, radius, shadow, and typography values
- `_sass/themes/` - dark and light themes
- `_sass/_semantic-tokens.scss` - semantic aliases used by components
- `_sass/components/` - reusable navigation, cards, forms, carousels, and layout
- `_sass/layouts/` - article, sections, intake, and portfolio styles
- `assets/css/` - site entry points and page geometry
- `assets/images/` - source images and brand assets

Do not redeclare design tokens in page stylesheets. Add reusable rules to
`_sass/` and keep asset-backed page geometry in `assets/css/`.

### CSS class names

- Use a `c-` block prefix and BEM elements and modifiers for new or migrated
  reusable components, for example `.c-card__title` and
  `.c-card__desc--related`. Keep page-specific and data-specific namespaces
  until those components are migrated.
- Use the shared `.c-grid` and `.c-stack` layout classes instead of introducing
  unprefixed alternatives such as `.grid` or `.stack`.
- Keep page-specific names in their page namespace, such as
  `.design-portfolio__approach`. Semantic typography classes such as
  `.authority` and `.technical` are intentional exceptions.
- When changing a component class, update its Sass selectors, templates,
  content, and any JavaScript-generated markup together.

## JavaScript

JavaScript features are small, page-specific enhancements:

- `main.js` - shared navigation and theme behavior
- `progress-bar.js` - scroll progress
- `search.js` - client-side search
- `bibtex.js` - BibTeX reference rendering
- `playlist-carousel.js` - lazy-loaded media carousel
- `collapse.js` and `toc.js` - expandable content and table-of-contents support
- `noise.js` - decorative page texture

## Content conventions

- Use Markdown for authored content pages.
- Use HTML only for complete standalone interfaces or reusable Jekyll markup.
- Put repeated or structured content in `_data/` instead of copying it.
- Use `permalink:` when a source folder should not appear in the public URL.
- Keep confidential case-study details out of public content; the site already
  uses pseudonyms where that applies.
- Public-interest safety resources are explicitly separate from consulting
  services and should not be presented as professional advice.

## Build and deployment

Jekyll builds the static site from the repository root. Generated HTML is not
edited directly.

```bash
bundle exec jekyll build
```

GitHub Pages publishes the `main` branch through the repository's Jekyll
deployment configuration. The live domain is configured by `CNAME`.
