/* DORZA tool prices — edit the numbers and plan lines here; tools.html and the home page update by themselves.
   Prices are US dollars per month. Yearly = monthly × yearMonths (10 = "2 months free"). */
window.DORZA_TOOL_PRICING = {
  yearMonths: 10,
  trialDays: 14,
  whatsapp: '818090946384',
  setupFee: { from: 50, to: 150 },
  founding: { customers: 10, percent: 50, months: 3 },
  tools: {
    cargo: {
      name: 'JP-BD CargoFlow',
      plans: [
        { id: 'starter', usd: 49,  en: ['Parcel entry & bookings', 'Public tracking link for customers', 'Up to 300 parcels / month', '2 users'],
                                   bn: ['পার্সেল এন্ট্রি ও বুকিং', 'কাস্টমারের জন্য পাবলিক ট্র্যাকিং লিংক', 'মাসে সর্বোচ্চ ৩০০ পার্সেল', '২ জন ব্যবহারকারী'] },
        { id: 'pro',     usd: 99,  popular: true,
                                   en: ['Everything in Starter', 'Traveller trips, costs & dues', 'Up to 1,500 parcels / month', '5 users'],
                                   bn: ['Starter-এর সবকিছু', 'ট্র্যাভেলার ট্রিপ, খরচ ও পাওনার হিসাব', 'মাসে সর্বোচ্চ ১,৫০০ পার্সেল', '৫ জন ব্যবহারকারী'] },
        { id: 'business',usd: 199, en: ['Everything in Pro', 'Unlimited parcels & users', 'Your own branding', 'Priority support'],
                                   bn: ['Pro-এর সবকিছু', 'আনলিমিটেড পার্সেল ও ব্যবহারকারী', 'আপনার নিজের ব্র্যান্ডিং', 'অগ্রাধিকার সাপোর্ট'] }
      ]
    },
    cosin: {
      name: 'Cosin',
      plans: [
        { id: 'starter', usd: 29,  en: ['Stock in JP · transit · BD', 'Facebook orders & pre-orders', '1 user'],
                                   bn: ['JP · ট্রানজিট · BD — তিন জায়গার স্টক', 'Facebook অর্ডার ও প্রি-অর্ডার', '১ জন ব্যবহারকারী'] },
        { id: 'pro',     usd: 59,  popular: true,
                                   en: ['Everything in Starter', 'Weight-based shipping & landed cost', 'Monthly net profit, Excel & PDF reports', '3 users'],
                                   bn: ['Starter-এর সবকিছু', 'ওজনভিত্তিক শিপিং ও ল্যান্ডেড কস্ট', 'মাসিক নিট লাভ, Excel ও PDF রিপোর্ট', '৩ জন ব্যবহারকারী'] },
        { id: 'business',usd: 99,  en: ['Everything in Pro', 'Staff accounts with limited access', 'Up to 10 users', 'Priority support'],
                                   bn: ['Pro-এর সবকিছু', 'সীমিত অ্যাক্সেসসহ স্টাফ অ্যাকাউন্ট', 'সর্বোচ্চ ১০ জন ব্যবহারকারী', 'অগ্রাধিকার সাপোর্ট'] }
      ]
    },
    halal: {
      name: 'HalalStock',
      plans: [
        { id: 'starter', usd: 19,  en: ['1 shop', 'Barcode (JAN) scan entry', 'Stock & expiry tracking', '2 users'],
                                   bn: ['১টি দোকান', 'বারকোড (JAN) স্ক্যানে এন্ট্রি', 'স্টক ও মেয়াদের হিসাব', '২ জন ব্যবহারকারী'] },
        { id: 'pro',     usd: 39,  popular: true,
                                   en: ['Everything in Starter', 'Profit & loss dashboard', 'Sales reports', '5 users'],
                                   bn: ['Starter-এর সবকিছু', 'লাভ-ক্ষতির ড্যাশবোর্ড', 'বিক্রির রিপোর্ট', '৫ জন ব্যবহারকারী'] },
        { id: 'business',usd: 69,  en: ['Everything in Pro', 'Up to 3 shops', 'Unlimited users', 'Priority support'],
                                   bn: ['Pro-এর সবকিছু', 'সর্বোচ্চ ৩টি দোকান', 'আনলিমিটেড ব্যবহারকারী', 'অগ্রাধিকার সাপোর্ট'] }
      ]
    },
    shopin: {
      name: 'Shopin',
      plans: [
        { id: 'starter', usd: 12,  en: ['1 shop', 'Products with photos', 'Phone-camera barcode scan', 'One-tap stock in / out', 'Expiry & low-stock alerts', '2 users'],
                                   bn: ['১টি দোকান', 'ছবিসহ পণ্য', 'ফোনের ক্যামেরায় বারকোড স্ক্যান', 'এক চাপে স্টক যোগ / বিয়োগ', 'মেয়াদ ও কম স্টকের সতর্কতা', '২ জন ব্যবহারকারী'] },
        { id: 'pro',     usd: 25,  popular: true,
                                   en: ['Everything in Starter', 'Full history — who did what', 'CSV download', '5 users', 'Priority support'],
                                   bn: ['Starter-এর সবকিছু', 'পুরো হিস্ট্রি — কে কী করেছে', 'CSV ডাউনলোড', '৫ জন ব্যবহারকারী', 'অগ্রাধিকার সাপোর্ট'] }
      ]
    }
  }
};

/* ---- rendering (no need to edit below) ---- */
(function () {
  var P = window.DORZA_TOOL_PRICING;
  var T = {
    en: { from: 'From', mo: '/mo', yr: '/year', free: 'Free', seePlans: 'See plans →', kicker: 'Pricing', h2: 'Simple plans for every tool',
      sub: 'Pick a plan for the tool you need. Every plan starts with a {d}-day free trial — no card needed.',
      monthly: 'Monthly', yearly: 'Yearly', save: '2 months free', popular: 'Most popular', trial: 'Start {d}-day free trial',
      starter: 'Starter', pro: 'Pro', business: 'Business', billedYr: 'billed yearly',
      fTitle: 'Founding customer offer', fText: 'Our first {n} customers get {p}% off for the first {m} months.',
      note1: 'One-time setup fee ${a}–${b} (data import & training).', note2: 'Customers in Bangladesh: ask us for special pricing in Taka.',
      wa: 'Hello DORZA! I would like the {d}-day free trial of {tool} — {plan} plan ({bill}).' },
    bn: { from: 'শুরু', mo: '/মাস', yr: '/বছর', free: 'ফ্রি', seePlans: 'প্ল্যান দেখুন →', kicker: 'দাম', h2: 'প্রতিটা টুলের জন্য সহজ প্ল্যান',
      sub: 'যে টুল দরকার তার প্ল্যান বেছে নিন। প্রতিটা প্ল্যান {d} দিনের ফ্রি ট্রায়াল দিয়ে শুরু — কার্ড লাগবে না।',
      monthly: 'মাসিক', yearly: 'বাৎসরিক', save: '২ মাস ফ্রি', popular: 'সবচেয়ে জনপ্রিয়', trial: '{d} দিনের ফ্রি ট্রায়াল শুরু করুন',
      starter: 'Starter', pro: 'Pro', business: 'Business', billedYr: 'বছরে একবার বিল',
      fTitle: 'ফাউন্ডিং কাস্টমার অফার', fText: 'আমাদের প্রথম {n} জন কাস্টমার প্রথম {m} মাস {p}% ছাড় পাবেন।',
      note1: 'একবারের সেটআপ ফি ${a}–${b} (ডেটা তোলা ও ট্রেনিং)।', note2: 'বাংলাদেশের কাস্টমারদের জন্য টাকায় বিশেষ দাম — যোগাযোগ করুন।',
      wa: 'আসসালামু আলাইকুম DORZA! আমি {tool} — {plan} প্ল্যানের ({bill}) {d} দিনের ফ্রি ট্রায়াল নিতে চাই।' }
  };
  var DESC = { cargo: { en: 'Cargo business system', bn: 'কার্গো ব্যবসার সিস্টেম' },
               cosin: { en: 'Inventory & sales tracker', bn: 'ইনভেন্টরি ও বিক্রির হিসাব' },
               halal: { en: 'Grocery shop inventory', bn: 'মুদি দোকানের ইনভেন্টরি' },
               shopin: { en: 'Simple stock app', bn: 'সহজ স্টক অ্যাপ' } };
  var yearly = false;
  function lang() { return window.DorzaI18n ? DorzaI18n.get() : 'en'; }
  function t(k) { return T[lang()][k]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return new Intl.NumberFormat(lang() === 'bn' ? 'bn-BD' : 'en-US').format(n); }
  function usd(n) { return '$' + num(n); }
  function fill(s) { return s.replace('{d}', num(P.trialDays)).replace('{n}', num(P.founding.customers)).replace('{p}', num(P.founding.percent))
    .replace('{m}', num(P.founding.months)).replace('{a}', num(P.setupFee.from)).replace('{b}', num(P.setupFee.to)); }

  function renderFrom() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-from]'), function (el) {
      var id = el.getAttribute('data-from'), link = el.getAttribute('data-link');
      if (id !== 'free' && !(P.tools[id] && P.tools[id].plans.length)) return;
      var price = id === 'free' ? '<b>' + esc(t('free')) + '</b>'
        : '<span>' + esc(t('from')) + '</span> <b>' + esc(usd(P.tools[id].plans[0].usd)) + '</b><span>' + esc(t('mo')) + '</span>';
      el.innerHTML = price + (link ? ' <a href="' + esc(link) + '">' + esc(t('seePlans')) + '</a>' : '');
    });
  }

  function renderPricing() {
    var box = document.getElementById('pricingApp'); if (!box) return;
    var bill = yearly ? t('yearly') : t('monthly');
    var html = '<div class="sec-head"><div class="kicker">' + esc(t('kicker')) + '</div><h2>' + esc(t('h2')) + '</h2><p>' + esc(fill(t('sub'))) + '</p></div>' +
      '<div class="founding"><b>' + esc(t('fTitle')) + '</b><span>' + esc(fill(t('fText'))) + '</span></div>' +
      '<div class="bill-switch" role="group" aria-label="Billing"><button data-bill="m" aria-pressed="' + !yearly + '">' + esc(t('monthly')) + '</button>' +
      '<button data-bill="y" aria-pressed="' + yearly + '">' + esc(t('yearly')) + ' <small>' + esc(t('save')) + '</small></button></div>';
    ['cargo', 'cosin', 'halal', 'shopin'].forEach(function (id) {
      var tool = P.tools[id];
      html += '<div class="price-tool" id="price-' + id + '"><h3>' + esc(tool.name) + ' <span>' + esc(DESC[id][lang()]) + '</span></h3><div class="plans' + (tool.plans.length === 2 ? ' two' : '') + '">';
      tool.plans.forEach(function (pl) {
        var amount = yearly ? pl.usd * P.yearMonths : pl.usd;
        var msg = fill(t('wa')).replace('{tool}', tool.name).replace('{plan}', t(pl.id)).replace('{bill}', bill);
        html += '<div class="plan' + (pl.popular ? ' pop' : '') + '">' + (pl.popular ? '<span class="pop-tag">' + esc(t('popular')) + '</span>' : '') +
          '<div class="pname">' + esc(t(pl.id)) + '</div><div class="pprice"><b>' + esc(usd(amount)) + '</b><span>' + esc(yearly ? t('yr') : t('mo')) + '</span></div>' +
          '<div class="pnote">' + (yearly ? esc(t('billedYr')) + ' · ' + esc(t('save')) : '&nbsp;') + '</div>' +
          '<ul>' + pl[lang()].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<a class="btn' + (pl.popular ? '' : ' ghost') + '" target="_blank" rel="noopener" href="https://wa.me/' + P.whatsapp + '?text=' + encodeURIComponent(msg) + '">' + esc(fill(t('trial'))) + '</a></div>';
      });
      html += '</div></div>';
    });
    html += '<p class="price-notes">' + esc(fill(t('note1'))) + '<br>' + esc(t('note2')) + '</p>';
    box.innerHTML = html;
  }

  function render() { renderFrom(); renderPricing(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-bill]'); if (!b) return;
    yearly = b.getAttribute('data-bill') === 'y'; renderPricing();
  });
  document.addEventListener('dorza:lang', render);
  render();
})();
