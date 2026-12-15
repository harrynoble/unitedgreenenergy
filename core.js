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

  /* The shop's numbers, written once. WhatsApp is the main phone. */
  UG.WA = '919497094334';
  UG.MAIL = 'ugeidukki@gmail.com';
  UG.wa = function (text) {
    return 'https://wa.me/' + UG.WA + '?text=' + encodeURIComponent(text);
  };
})();
