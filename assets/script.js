// DORZA — tiny vanilla JS: header state, mobile menu, scroll reveal, tools filter, WhatsApp form.
(function () {
  var header = document.querySelector('header');
  addEventListener('scroll', function () {
    header.classList.toggle('scrolled', scrollY > 8);
  }, { passive: true });

  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav nav');
  if (burger && nav) {
    burger.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  // Tools hub filter
  var chips = document.querySelectorAll('.chip[data-filter]');
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('on'); });
        chip.classList.add('on');
        var f = chip.getAttribute('data-filter');
        document.querySelectorAll('.tool-card').forEach(function (card) {
          var show = f === 'all' || card.getAttribute('data-status') === f;
          card.classList.toggle('hide', !show);
        });
      });
    });
  }

  // Contact form -> WhatsApp with prefilled message (no backend needed)
  var form = document.getElementById('lead-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (id) { return (document.getElementById(id) || {}).value || ''; };
      var bn = document.documentElement.lang === 'bn';
      var text = (bn ? 'আসসালামু আলাইকুম, আমি ' + v('f-name') + '।\n' : 'Hello, I am ' + v('f-name') + '.\n') +
        (bn ? 'বিষয়: ' : 'Topic: ') + v('f-topic') + '\n' + v('f-msg') +
        (v('f-phone') ? (bn ? '\nআমার নম্বর: ' : '\nMy number: ') + v('f-phone') : '');
      open('https://wa.me/818090946384?text=' + encodeURIComponent(text), '_blank');
    });
  }
})();
