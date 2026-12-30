# GRHECIG website

A static website for Green Hearts Empowerment Common Initiative Group (GRHECIG).
It is plain HTML, CSS and JavaScript with no build step, so it can be uploaded to any web host
(cPanel, Netlify, GitHub Pages and similar).

## Pages

| File | Page |
|------|------|
| `index.html` | Home |
| `about.html` | About GRHECIG |
| `departments.html` | Overview of the four departments |
| `department-agriculture.html` | Agricultural Department |
| `department-health.html` | Health Department |
| `department-peace-development.html` | Sustainable Peace and Development Department |
| `department-environment.html` | Environmental Protection Department |
| `what-we-do.html` | The eight activity areas |
| `projects.html` | Projects and activities (completed / ongoing / planned filter) |
| `team.html` | Executive Bureau and governance |
| `get-involved.html` | Membership, volunteer, partnership and in-kind support forms |
| `news.html` | News, stories and events |
| `contact.html` | Contact details and contact form |
| `privacy.html` | Privacy notice |
| `404.html` | "Page not found" page (most hosts use it automatically) |

Styles live in `assets/css/styles.css`; behaviour in `assets/js/main.js`; images in `assets/img/`.

## Before going live: replace placeholders

1. **Email, phone and WhatsApp.** Set. The official email is Greenheartsempowerment@gmail.com and the
   phone/WhatsApp number is +237 676 488 268. To change them, edit the settings at the top of
   `assets/js/main.js` (`email`, `whatsapp`, `phone`, `phoneLink`), and also the same text in each page's
   footer and on `contact.html`, which show the details even if JavaScript is off.
2. **Photos.** All photos are free placeholders from Unsplash, Wikimedia Commons and rawpixel (credits below). Replace them with GRHECIG's own
   photos, keeping the same file names in `assets/img/`, or update the `src` in the HTML.
   Get permission from anyone identifiable before publishing.
3. **Team photos and bios.** `team.html` shows initials. Add approved photos and short bios with consent.
4. **Proposed copy to approve.** The mission, vision, values and "reply within three working days"
   promise were written for the site and are not in the Articles of Association. Ask the Executive Bureau to approve or edit them.
5. **Department copy to approve.** The department descriptions and focus areas were written for the
   site. Agriculture, Health and Environmental Protection follow the objectives in Article 2 of the
   Articles of Association. The Articles do not mention "departments" or "peace", so the Sustainable
   Peace and Development page (especially "Dialogue and social cohesion") is based on Objectives 2
   and 8 and needs the Executive Bureau's approval. Department leads, when appointed, can be added
   to each department page.
   The five home-page hero slides (one intro plus one per department) were also written for the site
   and need the same approval. Edit them in `index.html` inside `<section class="hero hero--carousel">`;
   each slide's photo is a placeholder that can be swapped for GRHECIG's own.
6. **Map.** The contact page links to a Google Maps search for "Mile 2 Nkwen Bamenda". Replace it with
   the exact office pin once confirmed.
7. **Registration.** The site does not claim GRHECIG is officially registered. Add that only once the
   registration certificate has been issued.
8. **Social links and domain.** Add official social media links to the footer, and add `og:url` /
   a `sitemap.xml` once the domain is known.

## How the forms work

There is no server. When a visitor fills a form correctly, the site prepares the message and the
visitor sends it from their own email app (or WhatsApp, once a number is set). To receive
submissions directly in an inbox instead, connect the forms to a service such as Formspree later.

## Departments menu

The Departments dropdown is the same on every page. To rename a department or change its one-line
description, edit the `<div class="nav__menu" id="dept-menu">` block, the `drawer__sub` list (mobile
menu) and the Departments column in the footer, in every HTML file (find and replace works well).

## Adding news or projects

Copy an existing `<article class="news-card">` block in `news.html` (and the home page), or an
`<article class="project" data-status="...">` block in `projects.html`. Use
`data-status="completed"`, `"ongoing"` or `"planned"`. The filter counts update automatically.

## Preview locally

```bash
python3 -m http.server 8080
```
Then open http://localhost:8080.

## Photo credits (Unsplash licence, placeholders)

| File | Photographer |
|------|--------------|
| hero-lettuce-rows.webp | Divaris Shirichena |
| farmer-harvest.webp | Richard Nyoni |
| farmer-field.webp | Richard Nyoni |
| women-planting.webp | Annie Spratt |
| rice-field-group.webp | Lesly Derksen |
| training-session.webp | Michael Ali |
| vegetables-basket.webp | Vije Vijendranath |
| tomato-market.webp | Tunde Buremo |
| seedlings.webp | Rachel Reinhardt |
| market-stall.webp | Erik Hathaway |
| seedling-hands.webp | E. Diop |
| irrigation-team.webp | daniel kawed |
| woman-smiling-field.webp | Annie Spratt |
| group-planting.webp | Annie Spratt |
| woman-open-field.webp | Tomiwa Ogunmodede |
| soil-hands.webp | GreenForce Staffing |
| planting-rows.webp | EqualStock |
| community-field.webp | Annie Spratt |

### Other free photos (not Unsplash)

The four CC BY photos need visible credit on the site. All six are credited on `privacy.html#photo-credits` (linked from every footer).
Keep that list in step if you change or remove them.

| File | Source and licence |
|------|--------------------|
| health-checkup.webp | U.S. Embassy Ghana, public domain (via rawpixel) |
| health-worker-children.webp | Public domain (via rawpixel, image 8759792). Shows a Cameroon MINSANTE malaria campaign vest |
| peace-community-gathering.webp | "Speaking out" by DFID, CC BY 2.0 (Flickr 12324137973) |
| tree-nursery.webp | "Africa Food Security 20" by Kate Holt/AusAID, CC BY 2.0 (Wikimedia Commons) |
| community-cleanup.webp | "Community clean up campaign 11" by Shadrack D Nantomah, CC BY 4.0 (Wikimedia Commons) |
| tree-planting-cameroon.webp | "Cameroon 2007 - men planting trees" by Trees for the Future, CC BY 2.0 (Wikimedia Commons) |

Icons: Lucide (ISC licence). Fonts: Plus Jakarta Sans and Instrument Serif (Google Fonts, OFL).
