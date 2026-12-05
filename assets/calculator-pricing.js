/* DORZA Website Cost Calculator — PRICE & RATE SETTINGS
   Edit the numbers here; the calculator page (/calculator/) updates by itself.
   All prices are in US dollars. BDT and JPY are converted with the rates below.
   Package savings ("Save $X · Y%") are calculated automatically from the item prices. */
window.DORZA_PRICING = {
  base: 150,          // base website setup (always included)
  perPage: 35,        // price per page
  maxPages: 20,       // slider maximum; at the maximum the page shows "20+" and "we'll quote separately"
  expressPct: 0.20,   // express delivery = +20% of the project cost

  features: {         // custom builder add-ons
    ui: 100,          // custom UI/UX branding
    cms: 150,         // admin dashboard / CMS
    ecom: 350,        // e-commerce / online shop
    pay: 180,         // online payment gateway
    lang: 120,        // multi-language
    book: 150,        // booking / appointment system
    chat: 40,         // WhatsApp / live chat & contact form
    seo: 90           // basic SEO & Google Maps
  },

  hosting: {          // shown under "Delivery & running costs"
    setup: 80,        // one-time domain, hosting & SSL setup
    domainYr: 15,     // domain renewal per year   (set by owner later)
    hostingYr: 60     // hosting per year         (set by owner later)
  },

  maintenance: { basic: 15, pro: 40 },   // per month (set by owner later)

  packages: {         // pages + included features; price is the bundle price
    silver:   { usd: 259,  pages: 3,  features: ['chat'], extras: ['speed'] },
    gold:     { usd: 699,  pages: 8,  features: ['ui', 'cms', 'chat', 'seo'], popular: true },
    platinum: { usd: 1349, pages: 15, features: ['ui', 'ecom', 'pay', 'cms', 'chat', 'seo'], extras: ['support'] }
  },

  rates: { USD: 1, BDT: 123, JPY: 158 },  // approx. mid-market rates checked 4 Dec 2026 — update now and then
  round: { USD: 1, BDT: 100, JPY: 100 },  // converted prices are rounded to these steps

  whatsapp: '818090946384',
  defaultLang: 'en',      // fallback only; the site-wide EN/বাংলা switch decides
  defaultCurrency: 'USD'  // 'USD', 'BDT' or 'JPY'
};
