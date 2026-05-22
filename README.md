Kelvinet Technologies – Complete Website

Welcome to the Kelvinet Technologies official website repository.
This project is a fully responsive, modern, and professional static website for an IT services company. It includes service showcases, a blog, a careers page with job listings, an e‑commerce shop, a newsletter signup, a WhatsApp chat button, and a cookie consent banner.

---

📌 Table of Contents

· Overview
· Live Demo
· Features
· Technology Stack
· Folder Structure
· Installation & Setup
· Configuration
· Usage
· Customisation
· Email & Newsletter Setup
· Deployment
· Browser Support
· Credits
· License

---

Overview

Kelvinet Technologies provides IT solutions including web development, networking, security (CCTV), graphic design, branding, marketing, and IT consultancy.
The website consists of:

· Homepage – hero section, services, testimonials, contact form.
· Services page – detailed descriptions of all offered services.
· About page – company story, team, mission, values.
· Blog – dynamic blog posts loaded from a JSON file.
· Careers page – job listings (from jobs.json), application modal with validation.
· Shop page – product catalogue (smartphones, laptops, wearables, TVs) with cart and checkout (demo payments).
· Privacy & Terms – legal pages.

---

Live Demo

Replace with your actual live URL when deployed.
Example: https://kelvinettech.com

---

Features

🌐 General

· Fully responsive (mobile, tablet, desktop)
· Modern design with Kelvinet brand colors (Deep Navy, Bright Tech Blue, Fresh Green)
· Sticky navigation with scroll effect and active link highlighting
· Mobile hamburger menu with smooth slide‑in
· Back‑to‑top button
· Font Awesome 6 icons

🛠 Services

· Services page with seven service blocks (alternating layout)
· Individual service detail pages (full‑page modals) with features, stats, and CTA

📝 Blog

· Blog listing page (blog.html) – loads posts from posts.json
· Single post page (blog-post.html) – dynamic content based on URL parameter
· Categories, dates, excerpts, and share‑ready meta tags

💼 Careers

· Job openings loaded from jobs.json (active/inactive flag)
· “No vacancies” message with subscription form when no jobs are active
· Modal application form with client‑side validation (name, email, phone, CV link)
· No backend required – can be extended with EmailJS or Formspree

🛒 Shop (Kelvinet Shop)

· Product catalogue with categories (smartphones, laptops, watches, TVs)
· Add to cart, update quantities, remove items
· Cart modal with shipping calculation (free over $100)
· Checkout modal with address collection and payment method selection (M‑Pesa, PayPal, Card – demo)
· Orders stored in localStorage (demo only)
· Admin panel (admin.html) to manage products and orders

✉️ Newsletter

· Footer newsletter form with validation, loading spinner, and success/error messages
· Integrated with Formspree (free, no backend) – submissions sent to your email
· GDPR‑friendly note and link to privacy policy

💬 WhatsApp Floating Button

· Fixed green button at bottom right
· Opens WhatsApp chat with pre‑filled message and your business number
· Tooltip on hover (hidden on mobile)

🍪 Cookie Consent Banner

· GDPR‑compliant banner displayed on first visit
· Stores user choice in localStorage
· Accept / Decline buttons

📄 Legal Pages

· Privacy Policy (privacy.html) – comprehensive, with table of contents
· Terms of Use (terms.html) – detailed legal terms

---

Technology Stack

Layer Technologies
Frontend HTML5, CSS3 (custom variables, Flexbox, Grid), JavaScript (ES6+)
Icons Font Awesome 6.7.2
Fonts Google Fonts – Inter
Hosting Any static host (Netlify, Vercel, Cloudflare Pages, or traditional hosting)

---

Folder Structure

```
kelvinet-website/
├── index.html
├── about.html
├── services.html
├── blog.html
├── blog-post.html
├── careers.html
├── privacy.html
├── terms.html
├── jobs.json
├── styles.css
├── script.js
├── auth.js
├── img/
│   ├── favicon.png
│   ├── 1000090387.jpg
│   ├── blog-*.jpg
│   ├── product*.jpg
│   └── ... (all images)
└── README.md
```

---

Installation & Setup

1. Clone or download the repository

```bash
git clone https://github.com/your-username/kelvinet-website.git
cd kelvinet-website
```

2. No build step required

This is a plain static website. You can open index.html directly in a browser.

3. (Optional) Run a local server

For the best experience (to avoid CORS issues when fetching JSON), use a local development server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have live-server installed)
npx live-server
```

Then visit http://localhost:8000.

---

Configuration

🔑 Newsletter (Formspree)

· Create a free account at Formspree.
· Create a new form and copy the endpoint (e.g., https://formspree.io/f/xyz123).
· In script.js, update the endpoint variable inside the newsletter function.
· Set the recipient email to your business address (kelvinettech@gmail.com) in the Formspree dashboard.
· Enable reCAPTCHA if desired.

📧 Careers & Contact Forms (EmailJS – Optional)

If you want the careers application form or contact form to send real emails:

1. Sign up at EmailJS.
2. Create an email service and a template.
3. In careers.html (or script.js), replace the placeholder YOUR_PUBLIC_KEY, YOUR_SERVICE_ID, and YOUR_TEMPLATE_ID with your actual credentials.

💼 Job Listings (jobs.json)

Edit the jobs.json file to add, remove, or disable jobs.
Each job has an active property – set to false to hide a job without deleting it.
When no jobs are active, the careers page shows a “No open positions” message.

⚙️ WhatsApp Number

In index.html, change the number in the WhatsApp link:

```html
https://wa.me/254748816048?text=...
```

Replace 254748816048 with your actual WhatsApp number (country code, no plus sign).

---

Usage

Normal visitor

· Browse services, read blog, check careers, apply for jobs, shop products.
· Subscribe to newsletter via footer.
· Use WhatsApp button to contact support.

Admin (Shop Management)

· Log in at admin.html with:
  · Email: admin@kelvinet.com
  · Password: admin123
· Add/edit/delete products and update order statuses.

Developer

· Modify styles in styles.css – all brand colors are defined as CSS variables.
· Add new pages by following the same header/footer structure.
· Integrate real payment gateways (M‑Pesa, PayPal, Stripe) by replacing the demo checkout logic.

---

Email & Newsletter Setup

The newsletter uses Formspree. No backend code is required.
After setup, all subscriber emails will be sent to your configured email address.

To switch to EmailJS (if you prefer direct email delivery), replace the submitToFormspree function in the newsletter script with the EmailJS equivalent.

---

Deployment

Option 1: Free global CDN (recommended)

· Push your code to a GitHub repository.
· Connect the repository to Netlify, Vercel, or Cloudflare Pages.
· They will automatically deploy your site and provide a free URL (e.g., kelvinet.netlify.app).
· You can then add a custom domain (e.g., kelvinettech.com).

Option 2: Traditional web host

· Upload all files via FTP or cPanel File Manager to your host’s public_html directory.
· Ensure the domain points to the correct folder.

Environment variables (if using Netlify forms or other services)

· Not required for static hosting unless you add serverless functions.

---

Browser Support

Browser Version
Chrome latest
Firefox latest
Safari latest
Edge latest
Opera latest
Mobile browsers iOS Safari, Chrome for Android

---

Credits

· Icons: Font Awesome 6
· Fonts: Google Fonts – Inter
· Images: Unsplash (placeholders) + custom Kelvinet assets
· Form handling: Formspree, EmailJS
· Development: Kelvin Mwichwiri & contributors

---

License

This project is proprietary and owned by Kelvinet Technologies.
You may not copy, distribute, or reuse the code or assets without explicit permission from the owner.

For inquiries, contact: info@kelvinettech.co.ke

---

Contact

· Website: https://kelvinettechnologies.netlify.app/
· Email: info@kelvinettech.co.ke
· WhatsApp: +254 748 816 048
· Facebook: Kelvinet Technologies

---

Built with ♥️ by Kelvin | Powered by Purpose.
Last updated: May 2026
