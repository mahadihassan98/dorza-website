# DORZA Digital Solutions — website (dorzas.com)

Lightweight static site (plain HTML/CSS/JS, no build step, no framework).
Design: premium black + gold, Bengali-led (Hind Siliguri) with Inter for English.

## Pages
- `index.html` — home: hero, trust strip, services, featured tools, why DORZA, process, free page-audit CTA, footer
- `tools.html` — tools hub (tools.dorzas.com): status filter (সব / Live / আসছে / তৈরি হচ্ছে), tool cards
- `about.html` — about + both offices
- `contact.html` — lead form that opens WhatsApp with a prefilled message (no backend), direct contacts, offices
- `assets/` — styles.css, script.js, logo-mark.svg (vector master, transparent), logo-full.png (OG image)

## Contact points baked in
- WhatsApp: +81 80-9094-6384 (wa.me/818090946384) — floating button, audit CTA, contact form target
- Email: mahadi.hassan98@gmail.com
- Facebook Page: https://www.facebook.com/profile.php?id=61596749496274

## Tool links / statuses (keep truthful — update badges as tools ship)
- JP-BD CargoFlow — LIVE → https://cargo.dorzas.com (after the move; today it still serves on dorzas.com root)
- Website Cost Calculator — LIVE → https://dorzas.com/calculator/ (prices + exchange rates in assets/calculator-pricing.js)
- Inventory & Sales Tracker — তৈরি হচ্ছে (in development)
- Subtitle Studio is intentionally NOT listed (Mahadi's decision 2026-11-30: local Mac tool only)

## Deployment plan (Coolify on the Hostinger VPS)
1. Push this folder to a GitHub repo (e.g. `dorza-website`).
2. In Coolify: new application → public/private repo → build pack "Static" (or Docker with a tiny nginx image), domain `dorzas.com`.
3. Move CargoFlow: in its Coolify app, change the domain from `dorzas.com` to `cargo.dorzas.com`.
4. Tools hub: either a second static app on `tools.dorzas.com` serving the same repo with `tools.html` as its index, or serve tools.html at dorzas.com/tools and redirect tools.dorzas.com there. Simplest first step: one app, dorzas.com, hub at /tools.html.
5. DNS at Spaceship: A records for `@`, `cargo`, `tools` → VPS IP (Coolify issues HTTPS automatically via Let's Encrypt).
6. After go-live: verify /, /tools.html, cargo.dorzas.com login page, HTTPS on all three, and the WhatsApp links.
