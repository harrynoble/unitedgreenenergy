/* United Green core: one namespace, the shop's numbers and a few small
   helpers that the plan and the page logic share. */
(function () {
  'use strict';

  var UG = window.UG = window.UG || {};
  var root = document.documentElement;

  UG.u = {
    clamp: function (v, a, b) { return v < a ? a : v > b ? b : v; },
    debounce: function (fn, ms) {
      var t = 0;
      return function () {
        var self = this, args = arguments;
        clearTimeout(t);
        t = setTimeout(function () { fn.apply(self, args); }, ms);
      };
    },
    /* Indian grouping, so 78000 reads ₹78,000 */
    num: function (n) {
      try { return Number(n).toLocaleString('en-IN'); } catch (e) { return String(n); }
    }
  };

  UG.qs = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  UG.qsa = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* The visitor's motion setting, read once in the head of the page. */
  UG.reduced = function () { return root.classList.contains('is-reduced'); };

  var handlers = {};
  UG.on = function (name, fn) { (handlers[name] = handlers[name] || []).push(fn); };
  UG.emit = function (name, data) {
    (handlers[name] || []).forEach(function (fn) {
      try { fn(data); } catch (e) { console.error(e); }
    });
  };

  /* Call back when an element enters or leaves the viewport (with margin). */
  UG.watch = function (el, cb, margin) {
    if (!('IntersectionObserver' in window)) { cb(true); return null; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { cb(e.isIntersecting, e); });
    }, { rootMargin: margin || '0px' });
    io.observe(el);
    return io;
  };

  /* A box whose words change keeps one size. Hidden copies of its longest
     wordings share one grid cell with the words on show (.hold in
     styles.css), so the box always takes the room the longest of them needs,
     at any width and in either language, and nothing around it moves when
     the words change. list holds the wordings; fill(copy, item) writes one
     the way the page writes it, and plain text is written when there is no
     fill. The copies are hidden from screen readers and from searches. */
  UG.hold = function (box, list, fill) {
    if (!box) return;
    box.classList.add('hold');
    UG.qsa(':scope > .hold-copy', box).forEach(function (c) { c.remove(); });
    list.forEach(function (item) {
      var c = document.createElement('span');
      c.className = 'hold-copy';
      c.setAttribute('aria-hidden', 'true');
      if (fill) fill(c, item); else c.textContent = item;
      box.appendChild(c);
    });
  };

  /* The shop's numbers, written once. WhatsApp is the main phone. */
  UG.WA = '919497094334';
  UG.MAIL = 'ugeidukki@gmail.com';
  UG.wa = function (text) {
    return 'https://wa.me/' + UG.WA + '?text=' + encodeURIComponent(text);
  };

  /* Visitor statistics: hands an event to whichever service has been added
     to the page (Plausible, Umami or Google Analytics 4), and does nothing if
     none has. A statistics service must never break the page. */
  UG.track = function (name, props) {
    try {
      if (typeof window.plausible === 'function') window.plausible(name, props ? { props: props } : undefined);
      else if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, props);
      else if (typeof window.gtag === 'function') window.gtag('event', name, props || {});
    } catch (e) { /* ignore */ }
  };
})();
