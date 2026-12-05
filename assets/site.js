/* ENDER deneme sitesi: ikonlar, paket seçimi, galeri, yapışkan çubuk */
(function () {
  'use strict';

  // Mağaza ve ürün bilgileri (Shopify'daki ENDER Çarşaf Sabitleyici)
  var STORE = 'https://enderonline.com';
  var VARIANTS = {
    '68107687723176': { title: '1 Set (4 aparat)', price: 449 },
    '68107687755944': { title: '2 Set (8 aparat)', price: 749 },
    '68125384835240': { title: '3 Set (12 aparat)', price: 999 }
  };

  // Çizgi ikonlar
  var ICONS = {
    truck: '<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    'return': '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    corner: '<path d="M4 20V8a4 4 0 0 1 4-4h12"/><path d="M9 20v-7a4 4 0 0 1 4-4h7"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
    move: '<path d="M5 9l-3 3 3 3M19 9l3 3-3 3M2 12h20"/>',
    check: '<path d="M5 12l4 4L19 6"/>',
    chevronL: '<path d="M15 6l-6 6 6 6"/>',
    chevronR: '<path d="M9 6l6 6-6 6"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'
  };
  document.querySelectorAll('[data-icon]').forEach(function (el) {
    var p = ICONS[el.getAttribute('data-icon')];
    if (!p) return;
    el.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>');
  });

  function money(n) {
    return n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL';
  }

  // Paket + adet → toplam ve sepet linki
  document.querySelectorAll('[data-buy]').forEach(function (box) {
    var qty = 1;
    var out = box.querySelector('output');
    var totalEl = box.querySelector('[data-total]');
    var priceEl = box.querySelector('[data-price]');
    var links = document.querySelectorAll('[data-cart-link]');
    var stickyPrice = document.querySelector('[data-sticky-price]');

    function current() {
      var r = box.querySelector('input[name="variant"]:checked');
      return r ? r.value : Object.keys(VARIANTS)[0];
    }
    function update() {
      var id = current();
      var v = VARIANTS[id];
      if (out) out.value = qty;
      if (priceEl) priceEl.textContent = money(v.price);
      if (totalEl) totalEl.textContent = money(v.price * qty);
      if (stickyPrice) stickyPrice.textContent = v.title + ' · ' + money(v.price);
      var href = STORE + '/cart/add?id=' + id + '&quantity=' + qty;
      links.forEach(function (a) { a.href = href; });
    }
    box.addEventListener('change', update);
    box.querySelectorAll('[data-qty]').forEach(function (b) {
      b.addEventListener('click', function () {
        qty = Math.min(10, Math.max(1, qty + Number(b.getAttribute('data-qty'))));
        update();
      });
    });
    update();
  });

  // Galeri
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var track = g.querySelector('.gallery-track');
    var slides = track.querySelectorAll('img');
    var thumbs = g.querySelectorAll('.gallery-thumbs button');
    function go(i) {
      i = (i + slides.length) % slides.length;
      track.scrollTo({ left: track.clientWidth * i });
    }
    function index() { return Math.round(track.scrollLeft / track.clientWidth); }
    thumbs.forEach(function (t, i) { t.addEventListener('click', function () { go(i); }); });
    var prev = g.querySelector('.prev'), next = g.querySelector('.next');
    if (prev) prev.addEventListener('click', function () { go(index() - 1); });
    if (next) next.addEventListener('click', function () { go(index() + 1); });
    var raf;
    track.addEventListener('scroll', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        var i = index();
        thumbs.forEach(function (t, j) { t.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      });
    }, { passive: true });
  });

  // Yapışkan sepet çubuğu: ana satın alma butonu görünmezken çıkar
  var bar = document.querySelector('.sticky-bar');
  var anchor = document.querySelector('[data-sticky-anchor]');
  if (bar && anchor && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      bar.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0);
    }).observe(anchor);
  }

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
