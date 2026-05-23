# Kelvinet Technologies — Website Documentation

> **"Deciphering Complexity, Creating Simplicity."**

A complete, production-ready multi-page website for **Kelvinet Technologies** — an IT solutions company based in Maua, Meru, Kenya. The site covers web development, enterprise networking, security, IT support, graphic design, digital marketing, and IT consultancy services.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Live Site & Contact](#2-live-site--contact)
3. [Project Structure](#3-project-structure)
4. [Technology Stack](#4-technology-stack)
5. [Design System](#5-design-system)
6. [Page-by-Page Reference](#6-page-by-page-reference)
   - [index.html — Home](#61-indexhtml--home)
   - [about.html — About Us](#62-abouthtml--about-us)
   - [blog.html — Blog & Insights](#63-bloghtml--blog--insights)
   - [blog-post.html — Individual Post](#64-blog-posthtml--individual-post)
   - [careers.html — Careers](#65-careershtml--careers)
   - [privacy.html — Privacy Policy](#66-privacyhtml--privacy-policy)
   - [terms.html — Terms of Use](#67-termshtml--terms-of-use)
7. [Stylesheet Architecture](#7-stylesheet-architecture)
8. [JavaScript Reference](#8-javascript-reference)
9. [Reusable Components & Snippets](#9-reusable-components--snippets)
   - [WhatsApp Floating Button](#91-whatsapp-floating-button)
   - [Cookie Consent Banner](#92-cookie-consent-banner)
   - [Newsletter Subscription](#93-newsletter-subscription)
10. [Navigation System](#10-navigation-system)
11. [Forms Reference](#11-forms-reference)
12. [Image & Asset Reference](#12-image--asset-reference)
13. [SEO Implementation](#13-seo-implementation)
14. [Accessibility](#14-accessibility)
15. [Known Issues & Bug Fixes Applied](#15-known-issues--bug-fixes-applied)
16. [Deployment Guide](#16-deployment-guide)
17. [Adding New Content](#17-adding-new-content)
18. [Maintenance Checklist](#18-maintenance-checklist)
19. [Contacts & Credits](#19-contacts--credits)

---

## 1. Project Overview

Kelvinet Technologies' website is a **vanilla HTML5, CSS3, and JavaScript** multi-page application (MPA) — no frameworks, no build tools, no dependencies beyond Font Awesome and Google Fonts. This keeps it:

- **Fast** — no JavaScript framework overhead
- **Portable** — any shared hosting or static host works
- **Maintainable** — any developer can read and edit the files directly

The site is structured as a professional business presence with:

- A single-page application-style **Home** (`index.html`) where the main content and all 7 service detail pages are embedded and shown/hidden via JavaScript
- Separate HTML pages for About, Blog, Careers, Privacy Policy, and Terms of Use
- A shared design system (CSS variables, reusable components) across all pages

---

## 2. Live Site & Contact

| Detail | Value |
|---|---|
| **Domain** | `https://kelvinettech.com` |
| **Alt Domain** | `https://kelvinettech.co.ke` |
| **Phone** | +254 748 816 048 |
| **General Email** | info@kelvinettech.co.ke |
| **Careers Email** | careers@kelvinettech.co.ke |
| **Privacy/Legal Email** | privacy@kelvinettech.co.ke |
| **Legal Email** | legal@kelvinettech.co.ke |
| **Address** | 10101 Tech Town, Maua, Meru, Kenya |
| **Facebook** | https://www.facebook.com/profile.php?id=61573355518536 |
| **LinkedIn** | https://www.linkedin.com/in/kelvinet-technologies-90707b401 |
| **YouTube** | https://www.youtube.com/@KelvinetTechnologies |
| **WhatsApp** | https://wa.me/254748816048 |

---

## 3. Project Structure

```
kelvinet-technologies/
│
├── index.html              ← Home page (SPA-style, includes all service details)
├── about.html              ← About Us page
├── blog.html               ← Blog listing page
├── blog-post.html          ← Individual blog post (data-driven, slug-based)
├── careers.html            ← Careers & job listings
├── privacy.html            ← Privacy Policy
├── terms.html              ← Terms of Use
│
├── style.css               ← Global stylesheet (shared by all pages)
├── about.css               ← About page specific styles
├── blog.css                ← Blog listing page styles
├── shared-legal.css        ← Shared styles for careers, privacy, terms
│
├── script.js               ← Global JavaScript (shared by index.html)
│
├── whatsapp-widget.html    ← Standalone WhatsApp button snippet (copy/paste)
├── cookie-consent.html     ← Standalone cookie banner snippet (copy/paste)
├── newsletter-footer.html  ← Standalone newsletter section snippet (copy/paste)
│
└── img/                    ← All image assets
    ├── logo.jpg            ← Company logo
    ├── favicon.ico         ← Browser tab icon
    ├── file_hero.png       ← Home page hero image
    ├── about.png           ← About page team image
    ├── webdev.jpeg         ← Web development service image
    ├── networking.jpeg     ← Networking service image
    ├── security.png        ← Security service image
    ├── support.png         ← IT support service image
    ├── branding.png        ← Graphic design service image
    ├── marketing.png       ← Digital marketing service image
    ├── kelvin.jpg          ← Testimonial / team photo
    ├── Evans.jpg           ← Testimonial photo
    ├── team1.png           ← Kelvin Mwichwiri (Founder)
    ├── team2.webp          ← Sarah M. (Web Developer)
    ├── team3.png           ← John D. (Network Engineer)
    ├── team4.png           ← David O. (Creative Director)
    ├── team5.webp          ← Alice W. (IT Support Lead)
    ├── team6.jpg           ← Robert T. (Marketing Strategist)
    ├── client1–5.png       ← Client/partner logos (trusted-by section)
    └── og-image.jpg        ← Social media share preview image
```

---

## 4. Technology Stack

| Category | Technology | Version / Notes |
|---|---|---|
| Markup | HTML5 | Semantic elements throughout |
| Styling | CSS3 | Custom properties (variables), Flexbox, Grid |
| Scripting | Vanilla JavaScript | ES6+, no frameworks |
| Icons | Font Awesome | v6.7.2 via CDN |
| Fonts | Google Fonts | Inter (body) + Merriweather (blog posts) |
| Hosting | Any static host | Netlify, cPanel, GitHub Pages, Vercel all work |
| Forms | Native HTML forms | No backend yet — see [Forms Reference](#11-forms-reference) |

**No build step required.** No npm, no webpack, no compilation. Open any `.html` file in a browser and it works.

---

## 5. Design System

All design tokens are defined as CSS custom properties in `style.css` and are inherited by every page.

### Colour Palette

```css
:root {
  --primary:         #1C3553;   /* Deep Navy — headings, backgrounds */
  --primary-light:   #2F5A7A;   /* Lighter navy — hover states */
  --secondary:       #1FA3D6;   /* Bright Tech Blue — CTAs, accents, links */
  --secondary-light: #158FB5;   /* Darker blue — button hover */
  --accent:          #5CBF2A;   /* Fresh Green — success, highlights, icons */
  --accent-light:    #7DCF4A;   /* Lighter green — hover */
  --gray-bg:         #F9FAFB;   /* Section backgrounds */
  --dark-text:       #1A1F26;   /* Body text */
  --light-text:      #F8FAFC;   /* Text on dark backgrounds */
  --border-light:    #E5E7EB;   /* Card and section borders */
  --shadow:          0 10px 25px -5px rgba(0,0,0,0.1); /* Card shadows */
  --radius:          12px;      /* Global border radius */
  --transition:      0.3s ease-in-out; /* Global animation speed */
}
```

### Typography

| Element | Font | Weight | Size |
|---|---|---|---|
| Body | Inter | 400 | 1rem (16px) |
| Headings (H1) | Inter | 700–800 | clamp(2.2rem, 5vw, 3.4rem) |
| Section Titles | Inter | 700 | 2.2rem |
| Blog Article Body | Merriweather | 400 | 1.02rem |
| Labels / Tags | Inter | 700 | 0.75–0.85rem |

### Breakpoints

| Name | Width | Behaviour |
|---|---|---|
| Mobile | ≤ 480px | Single column, hamburger nav, stacked cards |
| Tablet | ≤ 768px | 2-column grids, compact hero |
| Small Desktop | ≤ 1024px | Sidebar collapses on blog/about |
| Desktop | > 1024px | Full layout with sidebars and multi-column grids |

### Utility Classes

```css
.container          /* 90% width, max 1200px, centred */
.btn                /* Base button styles */
.btn-primary        /* Filled blue CTA button */
.btn-outline        /* Bordered transparent button */
.section-title      /* Centred h2 with blue underline bar */
.section-subtitle   /* Grey paragraph under section titles */
.section-header     /* Wrapper for title + subtitle, centred, max 700px */
.back-to-top        /* Fixed position scroll-to-top button */
```

---

## 6. Page-by-Page Reference

### 6.1 `index.html` — Home

The home page is the most complex file. It operates as a **Single Page Application (SPA)** — the full main content and all 7 service detail pages live inside this single file and are shown/hidden via JavaScript routing.

#### Sections (in order)

| Section | ID | Description |
|---|---|---|
| Header | `#header` | Sticky nav with logo, hamburger toggle, links |
| Hero | `#home` | Headline, lead text, feature pills, CTA buttons, hero image |
| Services Grid | `#services` | 7 service cards, each with `data-detail` attribute |
| Why Choose Us | `#why-us` | 4 value cards (Security, Uptime, Innovation, Trust) |
| Testimonials | `#testimonials` | Slider with stats bar, 6 testimonial cards, nav dots |
| Contact | `#contact` | Quote request form + direct contact info |
| Service Details | `#detail-*` | 7 full-page detail sections (hidden by default) |
| Footer | `<footer>` | 4-column grid with links, services, social, legal |

#### Service Detail IDs

Each service card on the homepage links to a corresponding full-page detail section:

| Service | Card `data-detail` | Section ID |
|---|---|---|
| Web Development | `web` | `detail-web` |
| Networking | `net` | `detail-net` |
| Security & CCTV | `security` | `detail-security` |
| IT Support | `support` | `detail-support` |
| Graphics & Branding | `graphic` | `detail-graphic` |
| IT Consultancy | `consult` | `detail-consult` |
| e-Marketing | `marketing` | `detail-marketing` |

#### How Service Navigation Works

1. User clicks a "Explore Solution" button (`learn-more-btn`) on a service card
2. `script.js` hides `#mainContent` and shows the matching `#detail-{id}` section
3. URL hash updates to `#service-{id}` (e.g. `#service-web`) for bookmarking
4. "Back to Services" button (`data-back`) reverses this: hides detail, shows main content
5. Clicking any nav link also returns to main content and scrolls to the target section

#### Testimonials Slider

- 6 testimonial cards, auto-advances every 5 seconds
- 3 visible on desktop, 2 on tablet, 1 on mobile
- Dot pagination, prev/next buttons, touch/swipe support
- Card 2 is "featured" — dark navy background variant
- Each card shows: quote, avatar, name, role, service tag, star rating

#### Contact Form

Currently client-side only — calls `window.showSuccessMessage()` on submit. No data is sent anywhere yet. See [Forms Reference](#11-forms-reference) for backend integration options.

---

### 6.2 `about.html` — About Us

Requires `style.css` + `about.css`.

#### Sections (in order)

| Section | Class | Description |
|---|---|---|
| Hero | `.about-hero` | Headline, lead, pill badges, CTA buttons, hero image with floating badge |
| Stats Counter | `.about-stats` | 5 animated counters (100+ projects, 8+ years, 98% satisfaction, 7 services, 50+ businesses) |
| Who We Are | `.who-we-are` | Two-column: image with floating cards / text with feature list |
| Mission & Vision | `.purpose-section` | Two side-by-side cards, then 5 values in a row |
| Team | `.team-section` | 6 team member cards with hover social overlay |
| Why Kelvinet | `.why-kelvinet` | Dark navy section with checklist and 4 feature cards |
| Trusted By | `.trusted-by` | Auto-scrolling logo marquee |
| CTA | `.about-cta-section` | Full-width gradient CTA with two action buttons |

#### Animated Counters

The stat counters use `IntersectionObserver`. When `.stat-item` enters the viewport, a `countUp()` function animates from 0 to the value in `data-count`. Implemented inline in `about.html`'s `<script>` tag.

#### Team Members

| Position | Name | Role | Image |
|---|---|---|---|
| 1 | Kelvin Mwichwiri | Founder & Lead Consultant | `img/team1.png` |
| 2 | Sarah M. | Senior Web Developer | `img/team2.webp` |
| 3 | John D. | Network & Security Engineer | `img/team3.png` |
| 4 | David O. | Creative Director | `img/team4.png` |
| 5 | Alice W. | IT Support Lead | `img/team5.webp` |
| 6 | Robert T. | Digital Marketing Strategist | `img/team6.jpg` |

---

### 6.3 `blog.html` — Blog & Insights

Requires `style.css` + `blog.css`.

#### Sections

| Section | Class | Description |
|---|---|---|
| Hero | `.blog-hero` | Title, subtitle, live search bar |
| Featured Post | `.blog-featured` | Large 2-column card for the lead article |
| Main Layout | `.blog-layout` | 2-column: posts grid (left) + sidebar (right) |
| Filter Bar | `.blog-filter-bar` | 6 category filter buttons |
| Posts Grid | `.blog-grid` | 9 article cards + "no results" placeholder |
| Sidebar | `.blog-sidebar` | About widget, newsletter form, categories, popular posts, CTA |
| Footer | `<footer>` | Standard 4-column footer with newsletter form |

#### Category Filter System

```javascript
// Filter buttons use data-filter attribute
<button class="blog-filter" data-filter="networking">Networking</button>

// Cards use data-category and data-tags attributes
<article class="blog-card" data-category="networking" data-tags="mikrotik,wifi">
```

JavaScript in `blog.html` runs `filterCards()` on both search input and filter button click, showing/hiding cards based on both the active category and search query.

#### Category Colour Scheme

| Category | CSS Class | Color |
|---|---|---|
| Networking | `.cat-networking` | `#0e7490` (teal) |
| Security | `.cat-security` | `#b91c1c` (red) |
| Web Dev | `.cat-webdev` | `#6d28d9` (purple) |
| Marketing | `.cat-marketing` | `#b45309` (amber) |
| IT Tips | `.cat-tips` | `#3a8c10` (green) |

#### Blog Posts (Current)

| # | Title | Category | Author |
|---|---|---|---|
| 1 | 5 Signs Your Office Network Needs an Upgrade | Networking | John D. |
| 2 | Website Must-Haves for Kenyan Businesses in 2025 | Web Dev | Sarah M. |
| 3 | How to Choose the Right CCTV System | Security | John D. |
| 4 | Local SEO: Get Your Kenyan Business on Google Page 1 | Marketing | Robert T. |
| 5 | The 3-2-1 Backup Strategy Every Business Needs | IT Tips | Alice W. |
| 6 | Integrating M-Pesa Daraja API into Your Website | Web Dev | Sarah M. |
| 7 | MikroTik RouterOS: A Beginner's Setup Guide | Networking | John D. |
| 8 | 7 Branding Mistakes Costing Kenyan SMEs Customers | Marketing | David O. |
| 9 | 10 Windows 11 Shortcuts That Save Your Team 1 Hour/Day | IT Tips | Alice W. |

---

### 6.4 `blog-post.html` — Individual Post

Requires `style.css` + `blog.css`. All styles for the post page are embedded in a `<style>` block inside `blog-post.html`.

This page is **data-driven** — a single HTML file serves all 10 blog posts. The correct post is selected by reading the URL `?slug=` parameter.

#### How It Works

```
blog-post.html?slug=secure-business-network-2025
    ↓
JS reads: new URLSearchParams(window.location.search).get('slug')
    ↓
JS finds matching object in postsData[] array
    ↓
Renders full post: title, hero, author bar, article body, TOC, related posts
```

#### postsData Array

The 10 posts are stored as JavaScript objects at the bottom of `blog-post.html`. Each object has:

```javascript
{
  slug:          "unique-url-slug",
  title:         "Full article title",
  subtitle:      "Short description shown in hero",
  category:      "Networking",          // must match catColours keys
  date:          "April 10, 2025",
  author:        "Kelvin Mwichwiri",    // must match authorBios keys
  authorImg:     "img/team1.png",
  image:         "img/security.png",
  imageCaption:  "Caption text below hero image",
  content:       `<p>Full HTML article content...</p>`
}
```

#### Article Content Formatting

The `content` field accepts full HTML. Special styled elements available:

```html
<!-- Callout / highlight box -->
<div class="highlight-box">
  <strong>Label:</strong> Content here.
</div>

<!-- Checklist with green check icons -->
<ul class="checklist">
  <li>Item one</li>
  <li>Item two</li>
</ul>

<!-- Code block -->
<pre><code>your code here</code></pre>

<!-- Section heading (also creates TOC entry) -->
<h2>Section Title</h2>
```

#### Features

- **Reading progress bar** — 3px gradient bar at the very top tracking scroll position through the article
- **Auto-generated Table of Contents** — built from all `<h2>` tags in the article, with active highlighting as you scroll
- **Dynamic SEO** — `<title>`, Open Graph, and Twitter meta tags are all updated by JavaScript to match the loaded post
- **Read time calculator** — counts words in content, divides by 238 wpm
- **Share buttons** — Twitter, LinkedIn, Facebook, WhatsApp, Email, Copy Link (with clipboard API)
- **Author bio** — looked up from `authorBios` object by author name
- **Related posts** — 3 posts from the same category (or any 3 if same-category posts are insufficient)
- **404 state** — if the slug doesn't match any post, shows a friendly error with a link back to the blog
- **Comments section** — 3 seeded comments (static) + a submission form (client-side success state only)

#### To Add a New Blog Post

1. Add a new object to the `postsData` array at the bottom of `blog-post.html`
2. Add a matching card to `blog.html` in the posts grid (copy an existing card and update `data-category`, `data-tags`, `href`, `src`, title, excerpt, author)
3. If the author is new, add them to the `authorBios` object inside `blog-post.html`
4. Update the sitemap if you maintain one

---

### 6.5 `careers.html` — Careers

Requires `style.css` + `shared-legal.css`.

#### Sections

| Section | Class | Description |
|---|---|---|
| Hero | `.page-hero` | Title with pill badges (location, openings count, culture) |
| Filter Bar | `.careers-filter` | Filter by: All, Full-time, Part-time, Contract, Remote |
| Job Grid | `.job-openings` | 6 job cards, each with icon, title, tags, description, requirements list |
| Perks | `.perks-section` | 6 perk cards (Career Growth, Certifications, Remote, Culture, Tools, Impact) |
| Hiring Process | `.hiring-process` | 4-step process with numbered circles connected by gradient line |
| Open Application | `.open-application` | Dark navy banner with mailto link for unsolicited applications |

#### Job Listings (Current)

| Job Title | Type | Location |
|---|---|---|
| IT Support Engineer | Full-time | Nairobi |
| Full-Stack Web Developer | Full-time | Remote |
| Network Engineer | Full-time | Meru |
| Graphic Designer | Part-time | Remote |
| Digital Marketing Specialist | Full-time | Nairobi |
| Cybersecurity Consultant | Contract | Remote |

#### Application Modal

The modal (`#applyModal`) is triggered by clicking any "Apply Now" button (`apply-btn`). It:

1. Displays the job title in the modal header
2. Validates: Full Name (min 2 chars), Phone (Kenyan format 07/01/2547...), Email (regex), CV URL (must start with `https://`)
3. Shows a loading spinner on submit
4. Shows a success message and auto-closes after 4 seconds

#### Job Filter System

```javascript
// Clicking a filter button hides cards that don't match
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    jobCards.forEach(card => {
      const show = filter === 'all' || card.dataset.type === filter || card.dataset.location === filter;
      card.style.display = show ? '' : 'none';
    });
  });
});
```

---

### 6.6 `privacy.html` — Privacy Policy

Requires `style.css` + `shared-legal.css`.

#### Layout

Two-column layout: **sticky sidebar TOC** (desktop only, hidden on tablet/mobile) + **main document card**.

#### 12 Sections

| # | ID | Title |
|---|---|---|
| 1 | `#info-collect` | Information We Collect |
| 2 | `#info-use` | How We Use Your Information |
| 3 | `#legal-basis` | Legal Basis for Processing |
| 4 | `#info-share` | Sharing Your Information |
| 5 | `#data-security` | Data Security |
| 6 | `#retention` | Data Retention |
| 7 | `#cookies` | Cookies & Tracking Technologies |
| 8 | `#third-party` | Third-Party Links |
| 9 | `#children` | Children's Privacy |
| 10 | `#your-rights` | Your Rights |
| 11 | `#changes` | Changes to This Policy |
| 12 | `#contact-privacy` | Contact Us |

#### TOC Active Highlighting

`IntersectionObserver` watches all `.legal-section` elements. When one enters the viewport, the matching `.legal-toc a` link gets the class `toc-active` (blue highlight + chevron icon).

**Last Updated:** April 4, 2025
**Aligned with:** Kenya Data Protection Act 2019 + GDPR

---

### 6.7 `terms.html` — Terms of Use

Requires `style.css` + `shared-legal.css`. Identical structure to `privacy.html`.

#### 12 Sections

| # | ID | Title |
|---|---|---|
| 1 | `#acceptance` | Acceptance of Terms |
| 2 | `#use-of-site` | Acceptable Use of Website |
| 3 | `#ip` | Intellectual Property |
| 4 | `#services-pricing` | Services & Pricing |
| 5 | `#client-obligations` | Client Obligations |
| 6 | `#confidentiality` | Confidentiality |
| 7 | `#liability` | Limitation of Liability |
| 8 | `#indemnification` | Indemnification |
| 9 | `#third-party` | Third-Party Links & Services |
| 10 | `#termination` | Termination |
| 11 | `#governing-law` | Governing Law & Dispute Resolution |
| 12 | `#contact-terms` | Contact Us |

**Last Updated:** March 22, 2025
**Jurisdiction:** Republic of Kenya (Meru County courts)

---

## 7. Stylesheet Architecture

The site uses **4 separate CSS files**. Load order matters:

```html
<!-- Always load style.css first — it defines all CSS variables -->
<link rel="stylesheet" href="style.css">

<!-- Then load the page-specific stylesheet -->
<link rel="stylesheet" href="about.css">      <!-- about.html only -->
<link rel="stylesheet" href="blog.css">        <!-- blog.html + blog-post.html -->
<link rel="stylesheet" href="shared-legal.css"> <!-- careers, privacy, terms -->
```

### `style.css` — Global (1,678 lines)

Contains all global styles including:

- CSS Reset + custom properties (`:root`)
- Typography (body, headings, links)
- Layout utilities (`.container`, `.btn`, `.section-header`)
- Header/navigation (`.main-header`, `.nav-menu`, `.logo`, `.toggle-btn`)
- Hero section (`.hero`, `.hero-content`, `.hero-image`, `.hero-badge`)
- Services section (`.services`, `.service-card`, `.service-detail`)
- Why Choose Us section (`.why-us`, `.value-card`)
- Testimonials slider (`.testimonials`, `.testi-card`, `.testi-slider`, `.testi-controls`)
- Contact section (`.contact`, `.contact-form`, `.contact-info`, `.info-item`)
- Footer (`.footer-grid`, `.footer-col`, `.footer-bottom`)
- Back-to-top button (`.back-to-top`)
- Newsletter form (`.newsletter-form`, `.newsletter-group`, `.btn-newsletter`)
- Service detail pages (`.service-detail`, `.detail-hero`, `.detail-body`, `.detail-sidebar`, `.detail-service-list`, `.detail-process`, `.detail-tiers`, `.tech-tags`, `.detail-stats-card`, `.detail-cta-box`)
- Enhanced testimonials (`.testi-stats-bar`, `.testi-badge`, `.testi-slider-wrapper`)
- Bug fixes (`.value-card` hover)

### `about.css` — About Page (875 lines)

Scoped to `about.html`. Contains:

- `.about-label` — coloured pill badge used throughout
- `.about-hero` + all child classes — hero background, image, floating badge
- `.about-stats` — dark navy stats bar with animated counters
- `.who-we-are` — two-column image/text layout with floating cards
- `.purpose-section` — mission/vision cards + 5-column values grid
- `.team-section` + `.team-card` — team member cards with hover social overlay
- `.why-kelvinet` — dark navy section with dark cards and checklist
- `.trusted-by` + `.logo-marquee` — CSS keyframe marquee animation
- `.about-cta-section` — gradient CTA with radial glow

### `blog.css` — Blog Page (696 lines)

Scoped to `blog.html` (and partially reused by `blog-post.html` for the `.blog-card` component in related posts). Contains:

- `.blog-hero` — search bar, background gradients
- `.blog-featured` — large featured post card
- `.blog-grid` + `.blog-card` — post card layout
- `.blog-filter-bar` — category filter buttons
- `.blog-sidebar` + all widget styles
- Category colour classes (`.cat-networking`, `.cat-security`, etc.)
- Newsletter and footer newsletter styles

### `shared-legal.css` — Careers/Privacy/Terms (844 lines)

Shared by `careers.html`, `privacy.html`, and `terms.html`. Contains:

- `.page-label` — yellow/teal pill badge
- `.page-hero` — shared hero section with gradient background
- All careers-specific styles (`.job-card`, `.filter-btn`, `.apply-btn`, `.modal`, `.perk-card`, `.ps-step`)
- All legal page styles (`.legal-layout`, `.legal-toc`, `.legal-doc`, `.legal-section`, `.legal-highlight`, `.legal-contact-card`)

---

## 8. JavaScript Reference

### `script.js` — Global (287 lines)

Loaded by `index.html` only via `<script src="script.js" defer>`. All other pages have their JavaScript inline in a `<script>` tag at the bottom of the `<body>`.

#### Functions & Modules

```javascript
// ── MODULE 1: MOBILE NAVIGATION ──────────────────────────────
// Toggles navMenu.classList('show') on hamburger click
// Closes menu on outside click or nav link click (mobile only)

// ── MODULE 2: BACK TO TOP BUTTON ─────────────────────────────
// Shows .back-to-top when scrollY > 1000 (overridden by module 5)
// Smooth scrolls to top on click

// ── MODULE 3: FOOTER YEAR ────────────────────────────────────
// Sets #year span to current year: new Date().getFullYear()

// ── MODULE 4: SERVICE DETAIL ROUTING ─────────────────────────
showMainContent()        // Hides all detail sections, shows #mainContent
showServiceDetail(id)    // Hides #mainContent, shows #detail-{id}
checkHash()              // Reads URL hash, shows correct view on page load

// Triggers:
// .learn-more-btn[data-detail]  → showServiceDetail()
// [data-back]                   → showMainContent()
// .nav-link[data-section]       → showMainContent() + scrollIntoView()
// [data-request]                → showMainContent() + scroll to #contact

// ── MODULE 5: CONTACT FORM ───────────────────────────────────
window.showSuccessMessage()  // Shows #form-success for 4s, resets form

// ── MODULE 6: TESTIMONIALS SLIDER ────────────────────────────
// Self-contained IIFE. Manages state: currentIndex, visibleCount, autoplayTimer
goTo(index)       // Translates slider, updates dots and buttons
buildDots()       // Creates dot buttons dynamically
startAutoplay()   // setInterval 5000ms
stopAutoplay()    // clearInterval
init()            // Called on load and resize

// ── MODULE 7: SCROLL REVEAL ──────────────────────────────────
// IntersectionObserver on .service-card, .feature-item, .testi-card,
// .detail-service-item, .process-step
// Animates: opacity 0→1, translateY 24px→0, staggered by index % 4

// ── MODULE 8: BACK-TO-TOP THRESHOLD FIX ─────────────────────
// Overrides Module 2's threshold from 1000px to 300px
```

#### Page-Specific Inline JavaScript

Each separate page (`about.html`, `blog.html`, `careers.html`, `privacy.html`, `terms.html`) contains its own `<script>` block handling:

- Year update (`#year`)
- Mobile nav toggle
- Back-to-top button
- Page-specific features (counters, filters, modals, TOC observer, slider, etc.)

---

## 9. Reusable Components & Snippets

Three standalone snippet files are provided for adding features to any or all pages. Each file contains HTML, CSS, and JS in a single file with clear `<!-- copy this block -->` instructions.

### 9.1 WhatsApp Floating Button

**File:** `whatsapp-widget.html`

A fixed floating button in the bottom-left corner that opens WhatsApp with a pre-filled message. Features:

- SVG WhatsApp icon (no Font Awesome dependency)
- Animated pulse ring
- Notification badge (dismissed on first click, persisted in `localStorage`)
- Tooltip on hover
- Sits above the back-to-top button (`bottom: 90px`)

**To add to any page:** Paste the HTML just before `</body>`, add the CSS to `style.css`, add the JS to the page's `<script>` block.

**Phone number to update:**
```html
href="https://wa.me/254748816048?text=Hello%20Kelvinet%20Technologies!..."
```

### 9.2 Cookie Consent Banner

**File:** `cookie-consent.html`

A GDPR/Kenya DPA aligned cookie consent banner that slides up from the bottom. Features:

- Three actions: Accept All, Manage (opens preferences panel), Decline
- Preferences panel with toggle switches: Essential (always on), Analytics, Marketing
- Preference saved to `localStorage` as `kelvinet_cookie_pref` JSON object
- Re-openable via any element with `id="openCookieSettings"`
- Smooth slide-up animation (`transform: translateY(100%)` → `0`)

**Preference structure saved:**
```json
{
  "essential": true,
  "analytics": true,
  "marketing": false,
  "timestamp": "2025-04-10T12:00:00.000Z"
}
```

### 9.3 Newsletter Subscription

**File:** `newsletter-footer.html`

Two components in one file:

**Part A — Footer Column:** A compact form for the footer's 4th column. Includes inline email validation, loading spinner, and success/error states.

**Part B — Full-Width Section:** A large, branded newsletter section (dark navy gradient) to place above the footer on `index.html`. Has name + email fields, a bold CTA button, and list of content types subscribers receive.

**Integration options:**

| Service | Setup | Free Tier |
|---|---|---|
| Formspree | Replace `YOUR_FORMSPREE_ID` in fetch URL | 50 submissions/month |
| EmailJS | Replace `serviceId`, `templateId`, `publicKey` | 200 emails/month |
| Mailchimp | Use their hosted embed form URL | 500 contacts |

---

## 10. Navigation System

### Primary Navigation (All Pages)

```html
<nav class="nav-menu" id="navMenu">
  <ul>
    <li><a href="index.html">Home</a></li>
    <li><a href="index.html#services">Services</a></li>
    <li><a href="about.html">About Us</a></li>
    <li><a href="index.html#contact">Contact</a></li>
    <li><a href="careers.html">Careers</a></li>  <!-- or Blog -->
  </ul>
</nav>
```

### `index.html` Special Navigation

`index.html` uses a SPA-style navigation where nav links use `data-section` attributes instead of `href` values:

```html
<a href="#" class="nav-link" data-section="home">Home</a>
<a href="#" class="nav-link" data-section="services">Services</a>
<a href="about.html">About Us</a>   <!-- Normal link — leaves the page -->
<a href="#" class="nav-link" data-section="contact">Contact</a>
```

The `script.js` intercepts clicks on `.nav-link` elements, prevents default navigation, calls `showMainContent()`, then smooth-scrolls to the target section.

### Active State

All non-index pages mark the active nav item with `class="nav-active"`:

```css
/* In about.css and blog.css */
.nav-active { color: var(--secondary) !important; }
.nav-active::after { width: 100% !important; }
```

### Hamburger Menu (Mobile)

- Trigger: `#toggleBtn` button (`.toggle-btn`)
- Target: `#navMenu` (`.nav-menu`)
- Toggle class: `.show`
- Closes on: outside click, nav link click, `Escape` key (careers modal)

---

## 11. Forms Reference

### Forms on the Site

| Page | Form ID | Purpose | Backend |
|---|---|---|---|
| `index.html` | `#contactForm` | Quote request | ❌ None yet |
| `careers.html` | `#applicationForm` | Job application | ❌ None yet |
| `blog.html` | `#footerNewsletterForm` | Newsletter signup | ❌ None yet |
| `blog.html` (sidebar) | `#sidebarNewsletterForm` | Newsletter signup | ❌ None yet |
| `about.html` | `#newsletterForm` | Newsletter signup | ❌ None yet |

### Adding a Real Backend — Recommended Options

#### Option 1: Formspree (Easiest — no code changes)

```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
  <input type="email" name="email" required>
  <button type="submit">Submit</button>
</form>
```

1. Sign up at formspree.io
2. Create a new form, copy the endpoint ID
3. Replace `action` on any form. Done.

#### Option 2: EmailJS (JavaScript, no server)

```javascript
emailjs.send('service_id', 'template_id', {
  name: document.getElementById('name').value,
  email: document.getElementById('email').value,
  message: document.getElementById('message').value
}, 'public_key');
```

Load the SDK: `<script src="https://cdn.emailjs.com/dist/email.min.js"></script>`

#### Option 3: PHP Backend

```php
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $name    = htmlspecialchars($_POST['name']);
  $email   = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
  $message = htmlspecialchars($_POST['message']);
  
  mail('info@kelvinettech.co.ke', "New enquiry from $name", $message, "From: $email");
  echo json_encode(['success' => true]);
}
?>
```

Point the form's `action` to `send.php` and change method to `POST`.

---

## 12. Image & Asset Reference

All images live in the `img/` folder.

### Required Images (must exist for site to work correctly)

| File | Used By | Dimensions (recommended) |
|---|---|---|
| `img/logo.jpg` | All pages — header | 200×200px minimum, square |
| `img/favicon.ico` | All pages — browser tab | 32×32px ICO format |
| `img/file_hero.png` | `index.html` hero | 800×600px |
| `img/about.png` | `about.html` who-we-are | 600×500px |
| `img/webdev.jpeg` | Service detail + blog cards | 800×500px |
| `img/networking.jpeg` | Service detail + blog cards | 800×500px |
| `img/security.png` | Service detail + blog cards | 800×500px |
| `img/support.png` | Service detail + blog cards | 800×500px |
| `img/branding.png` | Service detail + blog cards | 800×500px |
| `img/marketing.png` | Service detail + blog cards | 800×500px |
| `img/team1.png` | About page, blog post author | 400×400px, square |
| `img/team2.webp` | About page, blog post author | 400×400px, square |
| `img/team3.png` | About page, blog post author | 400×400px, square |
| `img/team4.png` | About page, blog post author | 400×400px, square |
| `img/team5.webp` | About page, blog post author | 400×400px, square |
| `img/team6.jpg` | About page, blog post author | 400×400px, square |

### Optional Images (graceful fallback if missing)

| File | Used By |
|---|---|
| `img/kelvin.jpg` | Testimonials slider card 2 |
| `img/Evans.jpg` | Testimonials slider card 4 |
| `img/client1–5.png` | About page trusted-by marquee |
| `img/og-image.jpg` | Social media share preview |

### Optimisation Tips

- Convert all JPEG/PNG to WebP where possible — modern browsers support it
- Add `loading="lazy"` on all images below the fold (already done on most)
- Add `width` and `height` attributes to prevent Cumulative Layout Shift (CLS)
- Keep hero images under 200KB, compressed

---

## 13. SEO Implementation

### Meta Tags (Per Page)

Every page includes:

```html
<meta name="description" content="...">
<meta name="robots" content="index, follow">
<meta name="author" content="Kelvinet Technologies">
<link rel="canonical" href="https://kelvinettech.com/page.html">

<!-- Open Graph (Facebook, LinkedIn, WhatsApp previews) -->
<meta property="og:type" content="website">
<meta property="og:url" content="...">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://kelvinettech.com/assets/og-image.jpg">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="...">
<meta name="twitter:description" content="...">
<meta name="twitter:image" content="...">
```

### Bug: OG Image URL

The current `index.html` has a broken OG image URL:
```html
<!-- BROKEN: -->
<meta property="og:image" content="https://kelvinettech.comassets/og-image.jpg">

<!-- FIX: -->
<meta property="og:image" content="https://kelvinettech.com/assets/og-image.jpg">
```

### Dynamic SEO (blog-post.html)

The individual post page updates all meta tags dynamically via JavaScript after the post data is loaded:

```javascript
document.title = `${post.title} | Kelvinet Technologies`;
document.getElementById('metaDesc').setAttribute('content', post.subtitle);
document.getElementById('ogTitle').setAttribute('content', post.title);
// ... etc
```

### Recommended Additions

1. **`sitemap.xml`** — List all pages for Google to crawl. Should be at `https://kelvinettech.com/sitemap.xml`
2. **`robots.txt`** — Allow all crawlers and point to sitemap
3. **JSON-LD Schema** — Add `LocalBusiness` structured data to `index.html`
4. **Blog article Schema** — Add `Article` JSON-LD to each blog post

---

## 14. Accessibility

### Current Implementation

- All images have `alt` attributes
- All icon-only buttons have `aria-label`
- All nav `<a>` tags have `title` attributes on `index.html`
- Forms have `<label>` elements (some use `.sr-only` for visual hiding)
- Modal in `careers.html` has `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
- Testimonials prev/next buttons have `aria-label`
- Back-to-top button has `aria-label`
- Reading progress bar has `role="progressbar"` with `aria-valuenow`

### To Improve

- Add `skip to main content` link at top of each page
- Ensure all colour contrast ratios meet WCAG 2.1 AA (4.5:1 for text)
- Add `focus-visible` styles for keyboard navigation
- Test with screen reader (NVDA, VoiceOver)

---

## 15. Known Issues & Bug Fixes Applied

The following bugs were identified in the original files and corrected during the enhancement process:

| # | Issue | File | Status |
|---|---|---|---|
| 1 | OG image URL missing `/` between domain and path | `index.html` | ⚠️ Still present in index.html — fix manually |
| 2 | LinkedIn URL missing `https://` prefix | `index.html` footer | ⚠️ Still present — fix to `https://www.linkedin.com/...` |
| 3 | WhatsApp link has no phone number (`https://wa.me` only) | `index.html` contact | ⚠️ Fix to `https://wa.me/254748816048` |
| 4 | Favicon `rel="image/png"` should be `rel="image/x-icon"` for .ico files | `index.html` | ⚠️ Still present |
| 5 | Back-to-top fires at `scrollY > 1000` (very late on mobile) | `script.js` | ✅ Fixed — override added in Module 8 |
| 6 | `.value-card::after` bottom bar invisible (missing `position: relative` on parent) | `style.css` | ✅ Fixed in enhanced style.css |
| 7 | `.value-card` icon invisible on hover (white icon on white background) | `style.css` | ✅ Fixed — card turns navy on hover |
| 8 | Broken testimonial avatar `https://pravatar.cc` (random image each load) | `index.html` | ✅ Fixed — added `?u=grace` parameter |
| 9 | Broken image path `../img/kelvin.jpg` in testimonials | `index.html` | ✅ Fixed to `img/kelvin.jpg` |
| 10 | `contact` nav link has no `#contact` scroll target on `index.html` | `index.html` nav | ✅ Handled by `data-section` routing |
| 11 | `window.showSuccessMessage` is fragile global function | `script.js` | ⚠️ Works but should be refactored |

---

## 16. Deployment Guide

### Static Hosting (Recommended)

The entire site is static — no server-side language required. Any of these work:

#### Netlify (Free, Recommended)

1. Create account at netlify.com
2. Drag and drop your site folder into the Netlify dashboard
3. Your site is live instantly at a `.netlify.app` URL
4. Connect your custom domain in Site settings → Domain management
5. SSL is automatic (Let's Encrypt)

#### GitHub Pages (Free)

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/kelvinet-tech.git
git push -u origin main
```

Then enable GitHub Pages in repository Settings → Pages → Source: main branch.

#### cPanel Shared Hosting

1. Log into cPanel → File Manager
2. Navigate to `public_html/`
3. Upload all files maintaining the folder structure
4. Ensure `index.html` is in the root of `public_html/`
5. Configure your domain to point to this hosting

#### Vercel (Free)

```bash
npm i -g vercel
vercel
```

Follow the prompts. Vercel automatically detects static sites.

### Pre-Deployment Checklist

```
[ ] All images are present in img/ folder
[ ] Phone number in WhatsApp links: +254748816048
[ ] Email addresses are correct: info@kelvinettech.co.ke
[ ] Social media URLs are correct and include https://
[ ] OG image URL is fixed (https://kelvinettech.com/assets/og-image.jpg)
[ ] LinkedIn URL has https:// prefix
[ ] Favicon is the correct file
[ ] All internal links work (no broken hrefs)
[ ] Contact form has a real backend (Formspree/EmailJS/PHP)
[ ] Google Analytics or similar is set up (optional)
[ ] sitemap.xml exists and is submitted to Google Search Console
[ ] robots.txt exists
```

---

## 17. Adding New Content

### Adding a New Page

1. Copy the closest existing page as a template (e.g., copy `terms.html` for a new legal page)
2. Update the `<title>`, `<meta name="description">`, and `<link rel="canonical">`
3. Update the nav — add a `<li>` to `navMenu` and mark the new page's link as `nav-active`
4. Add the page to the footer's Quick Links column
5. Add the page to `sitemap.xml`

### Adding a New Service

1. Add a new service card to the `#services` grid in `index.html` with a unique `data-detail` value
2. Add a new `<div id="detail-{id}" class="service-detail">` section (copy an existing one)
3. Add to footer Services column: `<li><a class="service-footer-link" data-detail="{id}">Service Name</a></li>`
4. Add a corresponding service image to `img/`

### Adding a New Blog Post

1. **In `blog.html`:** Add a new `<article class="blog-card">` to the `#blogGrid`
   - Set `data-category` and `data-tags`
   - Set `href` to `blog-post.html?slug=your-slug`
   - Update sidebar category counts
2. **In `blog-post.html`:** Add a new object to `postsData[]`
   - Use the same `slug` as the href
   - Write full HTML content in the `content` field
3. **In `blog.html` sidebar:** Update the category count number
4. **In `sitemap.xml`:** Add the new post URL

### Adding a New Team Member

1. Add their photo to `img/teamN.ext`
2. In `about.html`, add a new `.team-card` to `.team-grid` (copy an existing card)
3. In `blog-post.html`, add to the `authorBios` object:
```javascript
'Full Name': {
  role: 'Their Job Title',
  bio: 'Two sentence bio...',
  img: 'img/teamN.ext'
}
```

### Adding a New Job

In `careers.html`, add a new `.job-card` div inside `#jobGrid`:
```html
<div class="job-card" data-type="fulltime" data-location="nairobi">
  <div class="job-card-header">
    <div class="job-icon"><i class="fas fa-code"></i></div>
    <div class="job-title-block">
      <h3>Job Title</h3>
      <div class="job-tags">
        <span class="job-badge">Full-time</span>
        <span class="job-location"><i class="fas fa-map-marker-alt"></i> Nairobi</span>
      </div>
    </div>
  </div>
  <p>Job description...</p>
  <ul class="job-requirements">
    <li>Requirement 1</li>
    <li>Requirement 2</li>
  </ul>
  <button class="apply-btn" data-job="Job Title">
    <i class="fas fa-paper-plane"></i> Apply Now
  </button>
</div>
```

Update the hero pill: `<span><i class="fas fa-briefcase"></i> 7 Open Positions</span>`

---

## 18. Maintenance Checklist

### Monthly

- [ ] Update "Last Updated" date on `privacy.html` and `terms.html` if policies changed
- [ ] Check all external links still work (social media, WhatsApp, LinkedIn)
- [ ] Review and respond to any contact form submissions
- [ ] Publish at least one new blog post to `blog.html` + `blog-post.html`
- [ ] Check Google Search Console for crawl errors

### Quarterly

- [ ] Run Google PageSpeed Insights on `index.html` and `about.html`
- [ ] Run Lighthouse accessibility audit
- [ ] Update Font Awesome CDN version if a new major version releases
- [ ] Review and update job listings on `careers.html`
- [ ] Check that all images are still loading correctly
- [ ] Verify contact form is still receiving submissions

### Annually

- [ ] Review and update `privacy.html` to reflect any changes in data practices
- [ ] Review `terms.html` for any legal updates
- [ ] Audit all team photos — update if staff has changed
- [ ] Review pricing information (once a pricing page is added)
- [ ] Renew domain registration and SSL certificate if not on auto-renew
- [ ] Update copyright year in footer (auto-updates via JS, but verify)

---

## 19. Contacts & Credits

### Built By

**Kelvin Mwichwiri**
Founder & Lead IT Consultant, Kelvinet Technologies
📍 Maua, Meru, Kenya
📧 info@kelvinettech.co.ke
📞 +254 748 816 048

### Third-Party Licenses

| Resource | License | URL |
|---|---|---|
| Font Awesome 6.7.2 | CC BY 4.0 (icons) / SIL OFL 1.1 (fonts) / MIT (code) | fontawesome.com |
| Inter Font | SIL Open Font License 1.1 | rsms.me/inter |
| Merriweather Font | SIL Open Font License 1.1 | fonts.google.com |
| Pravatar.cc (avatars) | Free to use | pravatar.cc |

### Browser Support

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Chrome Android | ✅ Full |
| Safari iOS 14+ | ✅ Full |
| IE 11 | ❌ Not supported (CSS variables not supported) |

---

*README last updated: May 2026*
*Website version: 2.0 (Enhanced Edition)*
