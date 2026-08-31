# Moldrivo — Software Agency Website

A premium, production-ready agency website for **Moldrivo**, built with **pure HTML5, CSS3 and Vanilla JavaScript (ES6)** — no frontend frameworks, no libraries.

The frontend is served by a small **Node.js / Express backend** that handles the AI chat proxy (Gemini), lead capture (SQLite), newsletter subscriptions, and email notifications. The Gemini API key lives only on the server (`.env`), never in the browser.

It features a fully redesigned luxury-minimalist site (Apple / Linear / Stripe-inspired) **wrapped around your existing AI sales-agent chatbot**.

---

## 🚀 Quick Start

1. **Install dependencies** (requires Node.js 18+ and build tools for `better-sqlite3`):

   ```bash
   npm install
   ```

2. **Configure environment** — copy the example and fill in your real values:

   ```bash
   cp .env.example .env
   # then edit .env: set GEMINI_API_KEY, SMTP_* (optional), EMAIL_TO (optional)
   ```

3. **Run the server** (serves the site + API):

   ```bash
   npm start          # or: npm run dev  (auto-reload)
   ```

4. Open `http://localhost:3000`.

> ⚠️ **API key**: the Gemini key goes in the server `.env` file (`GEMINI_API_KEY`), **not** in any JS file. The browser only talks to `/api/chat`.

---

## 📁 Project Structure

```
moldrivo/
├── index.html        # Home — hero, marquee, services, why-us, process, projects, testimonials, stats, CTA
├── services.html     # 12 service cards (features, tech, pricing)
├── portfolio.html    # Filterable grid + case-study modal
├── team.html         # Team member cards with socials
├── about.html        # Story, mission, values, timeline, achievements, stats
├── contact.html      # Contact form, map, FAQ, hours, Calendly
├── server.js         # Express server (static + /api routes)
├── package.json
├── .env.example      # copy to .env and fill in secrets
├── Assets/
│   ├── logo.svg / favicon.svg / og-image.svg
│   └── img/          # project covers + team portraits (SVG art)
├── CSS/
│   └── style.css     # design tokens, themes, components, animations, responsive
├── JS/
│   ├── config.js     # chat endpoint + action URLs
│   ├── api.js        # calls the backend /api/chat proxy
│   ├── main.js       # chatbot frontend logic
│   └── site.js       # website UI interactions (loader, nav, reveal, counters, filters, modal, FAQ…)
└── src/
    ├── config.js     # loads .env (Gemini key, model, port)
    ├── db.js         # SQLite (leads + subscribers)
    ├── mailer.js     # nodemailer notifications
    ├── utils.js      # validation + helpers
    ├── middleware/errors.js
    └── routes/       # health, contact, newsletter, chat
```

---

## 🤖 AI Sales Agent

The chat now runs through a **server-side proxy** so the Gemini API key never reaches the browser:

- **`JS/config.js`** — chat endpoint (`/api/chat`) + booking/WhatsApp/email URLs
- **`JS/api.js`** — `AI_Service` class that POSTs chat history to `/api/chat`
- **`JS/main.js`** — chat window logic (history, typing indicator, markdown, CTA buttons, download/clear chat, theme toggle)
- **`src/routes/chat.js`** — server route that calls the Gemini REST API with the hidden key and the same system prompt, lead-collection flow and `[SHOW_CTA]` trigger

The widget markup (`#moldrivo-widget-container`, `#moldrivo-chat-window`, `#moldrivo-fab`, chips, etc.) is included on every page, so the assistant is available site-wide.

### To customize the assistant
| What | Where |
| --- | --- |
| Gemini API key + model | `server .env` (`GEMINI_API_KEY`, `GEMINI_MODEL`) |
| Agent personality / pricing / lead rules | `src/routes/chat.js` → `SYSTEM_INSTRUCTION` |
| Booking, WhatsApp, email links | `JS/config.js` → `URLS` |

---

## 🎨 Design System

- **Palette** — `#0A0A0A` bg · `#111827` secondary · `#161B22` cards · `#2E8BFF` primary · `#A7FF3C` accent
- **Type** — *Space Grotesk* (display), *Inter* (body), *Instrument Serif* (italic accents)
- **Modes** — full **dark / light** theme via `[data-theme]`, persisted in `localStorage`
- **Motion** — preloader with counter, scroll-progress bar, page transitions, scroll reveal, counters, particles canvas, custom cursor glow, magnetic buttons, marquees, float cards — all hand-rolled in `JS/site.js` (no GSAP)

## 🧭 Editing Guide

- **Global styles & tokens** → `CSS/style.css` (variables at the top)
- **Site behavior** → `JS/site.js` (each feature is a numbered, commented block)
- **Project case studies** → `JS/site.js` → `PROJECTS` object (modal is populated from here)
- **Team / services / content** → directly in each HTML file
- **Replace placeholder URLs** (`calendly.com/moldrivo`, `wa.me/…`, `mailto:…`, social links) with your real ones

---

## ✅ Performance & SEO

- Semantic HTML, one CSS file, two small JS files (chatbot + site)
- Lazy-loaded images, `loading="lazy"`, SVG-based art (no heavy media)
- SEO meta, Open Graph, Twitter cards, canonical + `Organization` JSON-LD structured data
- Keyboard-focus styles and `prefers-reduced-motion` support for accessibility

---

## 🔧 To Do After Cloning

1. `npm install`, then copy `.env.example` → `.env` and add your **Gemini API key** there.
2. Replace **Calendly / WhatsApp / email / social URLs** in `JS/config.js` with real ones.
3. Swap the SVG avatar art in `Assets/img/` for real photos if desired.
4. Update the Google Map embed in `contact.html` to your location.
5. (Optional) Configure `SMTP_*` + `EMAIL_TO` in `.env` to receive lead emails.
