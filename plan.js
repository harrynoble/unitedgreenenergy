/* United Green plan: a KSEB bill goes in, as units or as the amount in
   rupees; the size of system that covers it, the subsidy it gets, what it
   takes off the bill, what it typically costs, the roof it needs and what it
   makes come out. The plan card, the subsidy chart and loan example, the dock
   at the bottom of the screen, the WhatsApp links and the form all show the
   same plan.

   Sizes are worked out on about 4 units a day for each kilowatt, a fair
   yearly average across Kerala, and 80 to 110 sq ft of shade-free roof per
   kilowatt, in half-kilowatt steps from 1 to 10 kW. The subsidy is PM Surya
   Ghar's for homes: Rs 30,000 a kilowatt for the first 2 kW and Rs 18,000 for
   the third, so Rs 78,000 at most.

   Bills use KSEB's rates in force from 1 April 2025 to 31 March 2027 (tariff
   revision circular of 22 March 2025) with the 10% electricity duty. Left
   out: the fuel surcharge, which changes every month, and the government's
   help on the smallest bills. A two-month bill is twice the bill for half the
   units. Homes: LT-1(a), single phase. Businesses: LT-VII(A) energy rates;
   their fixed charge depends on the connected load, so it is left out of both
   bills and the saving is the same. With solar, a home keeps the fixed charge
   for its total use (KSERC order of 22 September 2025) and the meter rent,
   and pays only for the units the panels don't cover.

   Typical prices: Rs 60,000 to 70,000 a kilowatt for an on-grid system with
   Indian panels, before the subsidy. The loan example: the scheme's rate for
   home systems up to 3 kW is the RBI repo rate plus 0.5% (6.5% from
   4 December 2026), for 90% of the price over 10 years. The sources for all
   of these are in the README. */
(function () {
  'use strict';

  var UG = window.UG, u = UG.u, t = UG.t;
  var card = UG.qs('.plan');
  if (!card) return;

  var UNITS_PER_KW_DAY = 4, DAYS_PER_MONTH = 30, ROOF = [80, 110];
  var MIN_KW = 1, MAX_KW = 10, MAX_UNITS = 9999, MAX_RUPEES = 199999;

  /* KSEB, for one month: [up to this many units, rupees a unit or a month] */
  var HOME_SLABS = [[50, 3.35], [100, 4.25], [150, 5.35], [200, 7.20], [250, 8.50]];
  var HOME_FLAT = [[300, 6.75], [350, 7.60], [400, 7.95], [500, 8.25], [Infinity, 9.20]];
  var HOME_FIXED = [[50, 50], [100, 85], [150, 105], [200, 140], [250, 160],
    [300, 220], [350, 240], [400, 260], [500, 285], [Infinity, 310]];
  var BIZ_FLAT = [[100, 6.05], [200, 6.80], [300, 7.50], [500, 8.15], [Infinity, 9.40]];
  var DUTY = 0.10, METER = 6;

  var PRICE = [60000, 70000];
  var LOAN = { rate: 0.065, months: 120, share: 0.9, upToKw: 3 };

  /* the quick picks, as units or as rupees */
  var CHIPS = { units: [250, 500, 750, 1000], rupees: [1500, 3500, 7000, 10000] };

  function subsidy(kw) {
    var first = Math.min(kw, 2), third = u.clamp(kw - 2, 0, 1);
    return Math.round(first * 30000 + third * 18000);
  }

  function rate(table, m) {
    for (var i = 0; i < table.length; i++) if (m <= table[i][0]) return table[i][1];
    return table[table.length - 1][1];
  }

  /* The energy charge for a month's units. A home's first 250 units go slab
     by slab; above that, every unit is charged at one rate. */
  function energy(m, home) {
    if (m <= 0) return 0;
    if (home && m <= 250) {
      var e = 0, from = 0;
      for (var i = 0; i < HOME_SLABS.length && m > from; i++) {
        e += (Math.min(m, HOME_SLABS[i][0]) - from) * HOME_SLABS[i][1];
        from = HOME_SLABS[i][0];
      }
      return e;
    }
    return m * rate(home ? HOME_FLAT : BIZ_FLAT, m);
  }

  /* One bill, from the units the house uses and the units KSEB charges for,
     which are fewer with solar. */
  function bill(used, charged, months, home) {
    var b = months * energy(charged / months, home) * (1 + DUTY);
    if (home) b += months * (rate(HOME_FIXED, used / months) + METER);
    return b;
  }

  /* The units behind a bill: the most whose bill comes within the amount. */
  function unitsFor(rupees, months, home) {
    var lo = 0, hi = MAX_UNITS;
    if (bill(hi, hi, months, home) <= rupees) return hi;
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (bill(mid, mid, months, home) <= rupees) lo = mid; else hi = mid;
    }
    return lo;
  }

  function instalment(amount) {
    var r = LOAN.rate / 12, f = Math.pow(1 + r, LOAN.months);
    return amount * r * f / (f - 1);
  }

  function to(v, step) { return Math.round(v / step) * step; }

  var state = { units: 480, months: 2, home: true, by: 'units', rupees: 0 };

  /* the plan for a bill: the one on show, or any other (s) */
  function calc(s) {
    s = s || state;
    var units = s.units, months = s.months, home = s.home;
    var raw = units / months / (UNITS_PER_KW_DAY * DAYS_PER_MONTH);
    var kw = u.clamp(Math.round(raw * 2) / 2, MIN_KW, MAX_KW);
    var made = kw * UNITS_PER_KW_DAY * DAYS_PER_MONTH * months;
    var make = to(made, 10);
    var sub = home ? subsidy(kw) : 0;
    var now = bill(units, units, months, home);
    var save = now - bill(units, Math.max(0, units - made), months, home);
    var yearly = save * 12 / months;
    var costLo = to(kw * PRICE[0] - sub, 1000), costHi = to(kw * PRICE[1] - sub, 1000);
    var loan = home && kw <= LOAN.upToKw;
    return {
      units: Math.round(units), months: months, home: home, by: s.by, rupees: Math.round(s.rupees),
      kw: kw,
      none: units <= 0,
      tiny: units > 0 && raw < 0.75,
      over: raw > MAX_KW + 0.25,
      sub: sub,
      roofLo: to(kw * ROOF[0], 10),
      roofHi: to(kw * ROOF[1], 10),
      make: make,
      share: units > 0 ? Math.round(make / units * 100) : 0,
      save: to(save, 10),
      costLo: costLo,
      costHi: costHi,
      payLo: yearly > 0 ? costLo / yearly : 0,
      payHi: yearly > 0 ? costHi / yearly : 0,
      month: to(now / months, 10),
      loan: loan,
      emiLo: loan ? to(instalment(kw * PRICE[0] * LOAN.share), 10) : 0,
      emiHi: loan ? to(instalment(kw * PRICE[1] * LOAN.share), 10) : 0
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
  var byBtns = UG.qsa('[data-by]', card);
  var byLabel = UG.qs('[data-by-label]', card);
  var chips = UG.qsa('[data-chip]', card);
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

  function put(el, text) { if (el && el.textContent !== text) el.textContent = text; }

  /* The unit has its own tag: in Malayalam it is a long word, set smaller. */
  function sized(el, text) {
    var m = /^([\d.]+\+? )(\D+)$/.exec(text);
    if (!m) { el.textContent = text; return; }
    var unit = document.createElement('span');
    unit.className = 'po-u';
    unit.textContent = m[2];
    el.textContent = m[1];
    el.append(unit);
  }

  function setSize(el, text) {
    if (!el || el.textContent === text) return;
    set(el, text);
    sized(el, text);
  }

  var speak = u.debounce(function (p) {
    if (!live) return;
    live.textContent = t.speak(p);
  }, 700);

  /* counted once a visit, the first time the visitor changes the plan */
  var counted = false;
  function used() {
    if (counted) return;
    counted = true;
    UG.track('Plan used');
  }

  function paint(say) {
    var p = calc();
    setSize(out.kw, kwText(p));
    set(out.sub, subText(p));
    if (out.sub) out.sub.closest('.po').classList.toggle('is-none', !p.home);
    set(out.save, t.save(p));
    put(out.saveper, t.saveper(p));
    put(out.costk, t.costk(p));
    set(out.cost, t.cost(p));
    put(out.pay, t.pay(p));
    set(out.roof, roofText(p));
    set(out.make, makeText(p));
    put(out.per, shareText(p));
    put(out.note, noteText(p));
    put(out.hint, t.hint(p));
    var shown = state.by === 'rupees' ? state.rupees : state.units;
    range.style.setProperty('--fill', (Math.min(shown, +range.max) / +range.max * 100).toFixed(2) + '%');
    if (say) { speak(p); used(); }
    UG.emit('plan', p);
  }

  /* One size for the card. Every box in it keeps the room its longest
     wording needs (UG.hold in core.js), so nothing in the card moves or
     changes size, whatever is typed or chosen. The wordings come from bills
     of every size the field takes, for one month and for two, for a home
     and for a business, as units and as rupees. */
  var plans = [];
  [1, 2].forEach(function (months) {
    [true, false].forEach(function (home) {
      for (var n = 0; n <= MAX_UNITS; n += n < 3000 ? 5 : 50) {
        plans.push(calc({ units: n, months: months, home: home, by: 'units', rupees: 0 }));
      }
      plans.push(calc({ units: MAX_UNITS, months: months, home: home, by: 'rupees', rupees: MAX_RUPEES }));
    });
  });

  /* The wordings a box can show: the longest of each kind, a kind being a
     wording with its figures left out (and of two the same length, the one
     with fewer narrow 1s), longest first. plan gives the plans themselves. */
  function kinds(words, keep, plan) {
    var best = {};
    plans.forEach(function (p) {
      var w = words(p), s = [].concat(w).join('\n');
      var k = s.replace(/\d/g, '0'), score = s.replace(/1/g, '').length;
      if (!(k in best) || score > best[k].score) best[k] = { score: score, len: s.length, w: w, p: p };
    });
    return Object.keys(best).map(function (k) { return best[k]; })
      .sort(function (a, b) { return b.len - a.len; })
      .slice(0, keep || 8)
      .map(function (b) { return plan ? b.p : b.w; });
  }

  /* a figure and the line beside it, as the card writes them */
  function pair(outer, first, second) {
    return function (c, w) {
      c.classList.add(outer);
      var a = document.createElement('span'); a.textContent = w[0];
      if (first) a.className = first;
      var b = document.createElement('span'); b.className = second; b.textContent = w[1];
      c.append(a, ' ', b);
    };
  }

  UG.hold(out.hint.parentNode, kinds(t.hint));
  if (byLabel) {
    UG.hold(byLabel.parentNode, [t.label('units'), t.label('rupees')], function (c, w) {
      c.classList.add('pi-label');
      c.textContent = w;
    });
  }
  UG.hold(out.kw.parentNode, kinds(kwText), sized);
  UG.hold(out.sub.parentNode, kinds(subText), function (c, w) {
    c.textContent = w;
    if (w === subText({ home: false })) c.classList.add('po-none');
  });
  UG.hold(out.roof.parentNode, kinds(roofText));
  UG.hold(out.make.closest('dd'), kinds(function (p) { return [makeText(p), shareText(p)]; }), pair('po-in', '', 'po-per'));
  UG.hold(out.save.closest('dd'), kinds(function (p) { return [t.save(p), t.saveper(p)]; }), pair('pm-in', 'pm-v', 'pm-per'));
  UG.hold(out.costk.parentNode, kinds(t.costk));
  UG.hold(out.cost.closest('dd'), kinds(function (p) { return [t.cost(p), t.pay(p)]; }), pair('pm-in', 'pm-v', 'pm-per'));
  UG.hold(out.note.parentNode, kinds(noteText));

  /* The field and the slider hold units or rupees, for one month or two. */
  function fit() {
    var two = state.months === 2, rupees = state.by === 'rupees';
    range.max = rupees ? (two ? '20000' : '10000') : (two ? '2000' : '1000');
    range.step = rupees ? (two ? '100' : '50') : (two ? '10' : '5');
    num.max = String(rupees ? MAX_RUPEES : MAX_UNITS);
    card.classList.toggle('is-rupees', rupees);
    var label = t.label(state.by);
    if (byLabel) byLabel.textContent = label;
    range.setAttribute('aria-label', label);
    var list = CHIPS[state.by];
    chips.forEach(function (b, i) {
      var v = list[+b.getAttribute('data-chip')], last = i === chips.length - 1;
      b.textContent = t.chip(state.by, v, last);
      b.setAttribute('aria-label', t.chipName(state.by, v, last));
    });
  }

  /* The field's box keeps one width for units and for rupees, the wider of
     the two (on the Malayalam page it spans the card, so it already does).
     Measured again when the page's fonts come in. */
  var box = UG.qs('.pi-num', card);
  function boxWidth() {
    if (!box || UG.lang === 'ml') return;
    var was = card.classList.contains('is-rupees'), w = 0;
    box.style.minWidth = '';
    [false, true].forEach(function (r) {
      card.classList.toggle('is-rupees', r);
      w = Math.max(w, box.getBoundingClientRect().width);
    });
    card.classList.toggle('is-rupees', was);
    box.style.minWidth = Math.ceil(w) + 'px';
  }
  window.addEventListener('load', boxWidth);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', boxWidth);

  /* what the field shows: a switch of period can leave half a unit or rupee
     behind, kept so that switching back returns the same figure */
  function value() { return Math.round(state.by === 'rupees' ? state.rupees : state.units); }

  function show(v) {
    num.value = String(v);
    range.value = String(Math.min(v, +range.max));
  }

  function setValue(v, from, quiet) {
    var rupees = state.by === 'rupees';
    v = Math.round(u.clamp(isFinite(v) ? v : 0, 0, rupees ? MAX_RUPEES : MAX_UNITS));
    if (rupees) {
      state.rupees = v;
      state.units = unitsFor(v, state.months, state.home);
    } else {
      state.units = v;
    }
    if (from !== 'num') num.value = String(v);
    if (from !== 'range') range.value = String(Math.min(v, +range.max));
    paint(!quiet);
  }

  /* what the bill comes to now, to the nearest ten rupees */
  function amount() { return to(bill(state.units, state.units, state.months, state.home), 10); }

  num.addEventListener('input', function () {
    var v = parseFloat(num.value);
    setValue(isNaN(v) ? 0 : v, 'num');
  });
  /* tidy the field when the visitor leaves it */
  num.addEventListener('change', function () { num.value = String(value()); });
  range.addEventListener('input', function () { setValue(parseFloat(range.value), 'range'); });

  function press(list, btn) {
    list.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
  }

  /* Units or rupees: the plan stays as it is, shown the other way. */
  byBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var by = b.getAttribute('data-by');
      if (by === state.by) return;
      press(byBtns, b);
      state.by = by;
      /* an amount typed in before comes back as it was, if the units haven't changed since */
      if (by === 'rupees' && unitsFor(state.rupees, state.months, state.home) !== Math.round(state.units)) state.rupees = amount();
      fit();
      show(value());
      paint(true);
    });
  });

  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      setValue(CHIPS[state.by][+b.getAttribute('data-chip')]);
    });
  });

  periodBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var months = +b.getAttribute('data-period');
      if (months === state.months) return;
      press(periodBtns, b);
      /* the same use, and so the same bill, over a different stretch of time:
         a two-month bill is twice the bill for one month */
      var k = months / state.months;
      state.months = months;
      fit();
      if (state.by === 'rupees') {
        state.rupees *= k;
        state.units = unitsFor(state.rupees, months, state.home);
      } else {
        state.units *= k;
      }
      show(value());
      paint(true);
    });
  });

  /* A home or a business: a bill typed in rupees stays as typed. */
  useBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var home = b.getAttribute('data-use') === 'home';
      if (home === state.home) return;
      press(useBtns, b);
      state.home = home;
      if (state.by === 'rupees') state.units = unitsFor(state.rupees, state.months, home);
      paint(true);
    });
  });

  /* Everything else that shows the plan ----------------------------------- */

  var chart = UG.qs('[data-chart]');
  var plot = chart && UG.qs('.ch-plot', chart);
  var read = chart && UG.qs('[data-chart-read]', chart);
  var emi = UG.qs('[data-emi]');

  /* the chart's reading for a plan: its size and the subsidy it gets */
  function reading(el, p) {
    el.textContent = '';
    if (!p.home) { el.textContent = t.chartBusiness; return; }
    var a = document.createElement('b'); a.textContent = kwText(p);
    var b = document.createElement('b'); b.textContent = '₹' + u.num(p.sub);
    el.append(t.chartPlan, a, t.chartGets, b, p.kw >= 3 ? t.chartMost : '');
  }

  /* both keep one size too, like the boxes in the card */
  if (read) {
    UG.hold(read.parentNode, kinds(function (p) {
      return p.home ? t.chartPlan + kwText(p) + t.chartGets + '₹' + u.num(p.sub) + (p.kw >= 3 ? t.chartMost : '') : t.chartBusiness;
    }, 8, true), reading);
  }
  if (emi) UG.hold(emi.parentNode, kinds(t.emi));
  var dockKw = UG.qs('[data-dock-kw]'), dockSub = UG.qs('[data-dock-sub]');
  var formLine = UG.qs('[data-plan-line]');
  var formCheck = formLine && formLine.closest('.check');

  UG.on('plan', function (p) {
    UG.qsa('[data-plan-wa]').forEach(function (a) { a.href = UG.wa(waText(p)); });

    if (plot) {
      chart.classList.toggle('is-business', !p.home);
      plot.style.setProperty('--px', String(Math.min(p.kw, MAX_KW) * 10));
      plot.style.setProperty('--py', (p.sub / 90000 * 100).toFixed(2));
      if (read) reading(read, p);
    }

    /* with no bill there is no loan to show: the box keeps its place, empty */
    if (emi) {
      var words = t.emi(p);
      emi.textContent = words;
      emi.parentNode.classList.toggle('is-empty', !words);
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
  function pick(list, attr, v) {
    list.forEach(function (b) { if (b.getAttribute(attr) === v) press(list, b); });
  }
  if (had && isFinite(had.units)) {
    if (had.months === 1) { state.months = 1; pick(periodBtns, 'data-period', '1'); }
    if (had.home === false) { state.home = false; pick(useBtns, 'data-use', 'business'); }
    state.units = u.clamp(had.units, 0, MAX_UNITS);
    state.rupees = isFinite(had.rupees) ? u.clamp(had.rupees, 0, MAX_RUPEES) : 0;
    if (had.by === 'rupees') { state.by = 'rupees'; pick(byBtns, 'data-by', 'rupees'); }
    fit();
    show(value());
    paint(false);
  } else {
    fit();
    var start = parseFloat(num.value);
    setValue(isNaN(start) ? 480 : start, null, true);
  }
  boxWidth();
})();
