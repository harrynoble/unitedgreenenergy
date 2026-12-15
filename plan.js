/* United Green plan: the units on a KSEB bill go in; the size of system that
   covers them, the subsidy it gets, the roof it needs and what it makes come
   out. The plan card, the subsidy chart, the dock at the bottom of
   the screen, the WhatsApp links and the form all show the same plan.

   Sizes are worked out on about 4 units a day for each kilowatt, a fair
   yearly average across Kerala, and 80 to 110 sq ft of shade-free roof per kilowatt, in
   half-kilowatt steps from 1 to 10 kW. The subsidy is PM Surya Ghar's for
   homes: Rs 30,000 a kilowatt for the first 2 kW and Rs 18,000 for the
   third, so Rs 78,000 at most. */
(function () {
  'use strict';

  var UG = window.UG, u = UG.u, t = UG.t;
  var card = UG.qs('.plan');
  if (!card) return;

  var UNITS_PER_KW_DAY = 4, DAYS_PER_MONTH = 30, ROOF = [80, 110];
  var MIN_KW = 1, MAX_KW = 10, MAX_UNITS = 9999;

  function subsidy(kw) {
    var first = Math.min(kw, 2), third = u.clamp(kw - 2, 0, 1);
    return Math.round(first * 30000 + third * 18000);
  }

  var state = { units: 480, months: 2, home: true };

  function calc() {
    var units = state.units, months = state.months;
    var raw = units / months / (UNITS_PER_KW_DAY * DAYS_PER_MONTH);
    var kw = u.clamp(Math.round(raw * 2) / 2, MIN_KW, MAX_KW);
    var make = Math.round(kw * UNITS_PER_KW_DAY * DAYS_PER_MONTH * months / 10) * 10;
    return {
      units: units, months: months, home: state.home,
      kw: kw,
      none: units <= 0,
      tiny: units > 0 && raw < 0.75,
      over: raw > MAX_KW + 0.25,
      sub: state.home ? subsidy(kw) : 0,
      roofLo: Math.round(kw * ROOF[0] / 10) * 10,
      roofHi: Math.round(kw * ROOF[1] / 10) * 10,
      make: make,
      share: units > 0 ? Math.round(make / units * 100) : 0
    };
  }

  /* Words for each part of a plan, shared by everything that shows it. They
     are written out in words.js, in the language of the page. */
  var kwText = t.kw, subText = t.sub, roofText = t.roof, makeText = t.make;
  var shareText = t.share, noteText = t.note, line = t.line, waText = t.wa;

  UG.plan = {
    calc: calc, subsidy: subsidy, line: line, waText: waText,
    kwText: kwText, subText: subText, roofText: roofText,
    state: state
  };

  /* The card --------------------------------------------------------------- */

  var num = UG.qs('.p-num', card);
  var range = UG.qs('.p-range', card);
  var periodBtns = UG.qsa('[data-period]', card);
  var useBtns = UG.qsa('[data-use]', card);
  var out = {};
  UG.qsa('[data-out]', card).forEach(function (e) { out[e.getAttribute('data-out')] = e; });
  var live = UG.qs('[data-plan-live]', card);

  function set(el, text) {
    if (!el || el.textContent === text) return;
    el.textContent = text;
    if (UG.reduced()) return;
    var dd = el.closest('dd') || el;
    dd.classList.remove('is-tick');
    void dd.offsetWidth;
    dd.classList.add('is-tick');
  }

  /* The unit has its own tag: in Malayalam it is a long word, set smaller. */
  function setSize(el, text) {
    if (!el || el.textContent === text) return;
    set(el, text);
    var m = /^([\d.]+ )(\D+)$/.exec(text);
    if (!m) return;
    var unit = document.createElement('span');
    unit.className = 'po-u';
    unit.textContent = m[2];
    el.textContent = m[1];
    el.append(unit);
  }

  var speak = u.debounce(function (p) {
    if (!live) return;
    live.textContent = t.speak(p);
  }, 700);

  function paint(say) {
    var p = calc();
    setSize(out.kw, kwText(p));
    set(out.sub, subText(p));
    out.sub && out.sub.closest('.po').classList.toggle('is-none', !p.home);
    set(out.roof, roofText(p));
    set(out.make, makeText(p));
    if (out.per) out.per.textContent = shareText(p);
    if (out.note) out.note.textContent = noteText(p);
    range.style.setProperty('--fill', (Math.min(p.units, +range.max) / +range.max * 100).toFixed(2) + '%');
    if (say) speak(p);
    UG.emit('plan', p);
  }

  function setUnits(v, from, quiet) {
    v = Math.round(u.clamp(isFinite(v) ? v : 0, 0, MAX_UNITS));
    state.units = v;
    if (from !== 'num') num.value = String(v);
    if (from !== 'range') range.value = String(Math.min(v, +range.max));
    paint(!quiet);
  }

  num.addEventListener('input', function () {
    var v = parseFloat(num.value);
    setUnits(isNaN(v) ? 0 : v, 'num');
  });
  /* tidy the field when the visitor leaves it */
  num.addEventListener('change', function () { num.value = String(state.units); });
  range.addEventListener('input', function () { setUnits(parseFloat(range.value), 'range'); });

  function press(list, btn) {
    list.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
  }

  periodBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var months = +b.getAttribute('data-period');
      if (months === state.months) return;
      press(periodBtns, b);
      /* the same use over a different stretch of time */
      var units = state.units * months / state.months;
      state.months = months;
      range.max = months === 2 ? '2000' : '1000';
      range.step = months === 2 ? '10' : '5';
      setUnits(units);
    });
  });

  useBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var home = b.getAttribute('data-use') === 'home';
      if (home === state.home) return;
      press(useBtns, b);
      state.home = home;
      paint(true);
    });
  });

  /* Everything else that shows the plan ----------------------------------- */

  var chart = UG.qs('[data-chart]');
  var plot = chart && UG.qs('.ch-plot', chart);
  var read = chart && UG.qs('[data-chart-read]', chart);
  var dockKw = UG.qs('[data-dock-kw]'), dockSub = UG.qs('[data-dock-sub]');
  var formLine = UG.qs('[data-plan-line]');
  var formCheck = formLine && formLine.closest('.check');

  UG.on('plan', function (p) {
    UG.qsa('[data-plan-wa]').forEach(function (a) { a.href = UG.wa(waText(p)); });

    if (plot) {
      chart.classList.toggle('is-business', !p.home);
      plot.style.setProperty('--px', String(Math.min(p.kw, MAX_KW) * 10));
      plot.style.setProperty('--py', (p.sub / 90000 * 100).toFixed(2));
      if (read) {
        read.innerHTML = '';
        if (!p.home) {
          read.textContent = t.chartBusiness;
        } else {
          read.append(t.chartPlan);
          var a = document.createElement('b'); a.textContent = kwText(p);
          var b = document.createElement('b'); b.textContent = '₹' + u.num(p.sub);
          read.append(a, t.chartGets, b, p.kw >= 3 ? t.chartMost : '');
        }
      }
    }

    if (dockKw) dockKw.textContent = kwText(p);
    if (dockSub) dockSub.textContent = t.dockSub(p);

    if (formLine) {
      formLine.textContent = line(p);
      formCheck.hidden = p.none;
    }
  });

  /* Start from the plan the visitor had in the other language, or from what
     the page already shows (a browser may have kept a typed value on reload). */
  var had = UG.arrived && UG.arrived.plan;
  if (had) {
    if (had.months === 1) periodBtns.forEach(function (b) { if (b.getAttribute('data-period') === '1') b.click(); });
    if (had.home === false) useBtns.forEach(function (b) { if (b.getAttribute('data-use') === 'business') b.click(); });
    num.value = String(had.units);
  }
  var start = parseFloat(num.value);
  setUnits(isNaN(start) ? 480 : start, null, true);
})();
