/* United Green page logic: opening hours by Kerala's clock, the header and
   the phone menu, the power cut switch, the photos and the chart as they come
   into view, the steps line, the plan dock and the enquiry form. Each part
   runs on its own, so one failing does not take the others down. */
(function () {
  'use strict';

  var UG = window.UG, u = UG.u, t = UG.t;

  var root = document.documentElement;

  function safe(name, fn) {
    try { fn(); } catch (e) { console.error('United Green: ' + name + ' failed', e); }
  }

  /* One scroll handler, once a frame, for the parts that follow the page. */
  var painters = [], queued = false;
  function onScroll(fn) { painters.push(fn); }
  function runPainters() {
    queued = false;
    painters.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  }
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(runPainters);
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);

  /* Kerala's clock --------------------------------------------------------- */

  /* Open Monday to Saturday, 9 am to 5 pm; closed on Sunday. Minutes after
     midnight, Sunday first: 540 = 9 am, 1020 = 5 pm. */
  var HOURS = [[], [540, 1020], [540, 1020], [540, 1020], [540, 1020], [540, 1020], [540, 1020]];
  var WEEKDAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  var parts = null;
  try {
    parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    });
  } catch (e) { parts = null; }

  /* The date and time in Karimpan, whatever the visitor's own clock says
     (many visitors are in the Gulf or elsewhere). For tests,
     UG.clock.fake = { y: 2026, m: 12, d: 13, day: 0, min: 600 } pins it, and
     UG.clock.paint() redraws everything that reads it. */
  var clock = UG.clock = { fake: null };
  function kerala() {
    if (clock.fake) return clock.fake;
    var dt = new Date();
    if (!parts || !parts.formatToParts) {
      var k = new Date(dt.getTime() + dt.getTimezoneOffset() * 60000 + 330 * 60000);
      return { y: k.getFullYear(), m: k.getMonth() + 1, d: k.getDate(), day: k.getDay(), min: k.getHours() * 60 + k.getMinutes() };
    }
    var o = {};
    parts.formatToParts(dt).forEach(function (p) { o[p.type] = p.value; });
    var day = WEEKDAY[o.weekday];
    if (day == null) day = dt.getDay();
    return {
      y: parseInt(o.year, 10), m: parseInt(o.month, 10), d: parseInt(o.day, 10), day: day,
      min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10)
    };
  }
  clock.now = kerala;

  function status(n) {
    n = n || kerala();
    var today = HOURS[n.day];
    if (today.length && n.min >= today[0] && n.min < today[1]) {
      return { open: true, text: t.openUntil(today[1]), n: n };
    }
    if (today.length && n.min < today[0]) {
      return { open: false, text: t.opensToday(today[0]), n: n };
    }
    for (var k = 1; k <= 7; k++) {
      var d = (n.day + k) % 7;
      if (!HOURS[d].length) continue;
      return { open: false, text: t.closedUntil(!today.length, k === 1 ? -1 : d, HOURS[d][0]), n: n };
    }
    return { open: false, text: t.closed, n: n };
  }
  clock.status = status;

  function paintHours() {
    var s = status();
    UG.qsa('[data-open]').forEach(function (e) {
      if (e.textContent !== s.text) e.textContent = s.text;
      e.classList.toggle('is-open', s.open);
    });
  }

  clock.paint = function () { paintHours(); };

  safe('clock', function () {
    UG.qsa('[data-year]').forEach(function (e) { e.textContent = String(kerala().y); });
    clock.paint();
    setTimeout(function () {
      paintHours();
      setInterval(function () { paintHours(); }, 60000);
    }, (61 - new Date().getSeconds()) * 1000);
  });

  /* Header ----------------------------------------------------------------- */

  var head = UG.qs('#head');
  var menuBtn = UG.qs('.menu-btn');
  var menu = UG.qs('#menu');
  var menuOpen = false;

  /* The section on screen is marked in the header's links and in the phone
     menu: the one crossing a line 40% of the way down the window. */
  safe('header', function () {
    /* the link to the section on screen is set a little heavier, and each
       header link keeps the width of its heavier self, so that its
       neighbours never shift as the reader scrolls */
    UG.qsa('.links a').forEach(function (a) {
      var w = document.createElement('span');
      w.textContent = a.textContent;
      a.textContent = '';
      a.append(w);
      UG.hold(a, [w.textContent]);
    });
    var links = UG.qsa('.links a, .menu-links a').map(function (a) {
      return { a: a, href: a.getAttribute('href'), sec: UG.qs(a.getAttribute('href')) };
    });
    onScroll(function () {
      head.classList.toggle('is-scrolled', window.scrollY > 8);
      var mark = window.innerHeight * 0.4, cur = null;
      links.forEach(function (l) {
        if (!l.sec) return;
        var r = l.sec.getBoundingClientRect();
        if (r.top <= mark && r.bottom > mark) cur = l.href;
      });
      links.forEach(function (l) {
        if (l.href === cur) l.a.setAttribute('aria-current', 'true');
        else l.a.removeAttribute('aria-current');
      });
    });
  });

  function closeMenu(focusButton) {
    if (!menuOpen) return;
    menuOpen = false;
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    if (focusButton) menuBtn.focus();
    queue();
  }

  safe('menu', function () {
    if (!menu || !menuBtn) return;
    menuBtn.addEventListener('click', function () {
      if (menuOpen) { closeMenu(false); return; }
      menuOpen = true;
      menu.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      queue();
    });
    UG.qsa('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { closeMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuOpen) { e.preventDefault(); closeMenu(true); }
    });
    document.addEventListener('click', function (e) {
      if (menuOpen && !head.contains(e.target)) closeMenu(false);
    });
    /* the width at which the stylesheet brings the links back */
    var wide = matchMedia('(min-width: 1100px)');
    var onWide = function (e) { if (e.matches) closeMenu(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  });

  /* Power cut switch: what each kind of system does when KSEB supply fails.
     The switch is the KSEB supply, so it is on until the power is cut. */
  safe('power cut', function () {
    var btn = UG.qs('[data-cut]');
    var table = UG.qs('[data-cut-table]');
    var say = UG.qs('[data-cut-say]');
    if (!btn || !table) return;
    var chips = UG.qsa('.st-state', table);
    /* the sentence and each system's state keep one size, whichever they say */
    if (say) UG.hold(say.parentNode, [t.cutOn, t.cutOff]);
    var states = chips.map(function (c) {
      var w = document.createElement('span');
      w.textContent = c.textContent;
      c.textContent = '';
      c.append(w);
      UG.hold(c, [c.getAttribute('data-state-on'), c.getAttribute('data-state-off')]);
      return w;
    });
    /* the power cut row is set heavier while the power is cut: each of its
       cells keeps the room of its heavier self, so the table keeps its size */
    UG.qsa('.st-cutrow .st-c', table).forEach(function (cell) {
      var box = document.createElement('span'), w = document.createElement('span');
      box.className = 'st-t';
      w.textContent = cell.textContent;
      cell.textContent = '';
      box.append(w);
      cell.append(box);
      UG.hold(box, [w.textContent]);
    });
    btn.addEventListener('click', function (e) {
      var cut = btn.getAttribute('aria-checked') !== 'false';
      btn.setAttribute('aria-checked', cut ? 'false' : 'true');
      table.classList.toggle('is-cut', cut);
      chips.forEach(function (c, i) {
        states[i].textContent = c.getAttribute(cut ? 'data-state-off' : 'data-state-on');
        c.classList.toggle('is-off', cut && i === 0);
        c.classList.toggle('is-battery', cut && i === 1);
      });
      say.textContent = cut ? t.cutOn : t.cutOff;
      if (e.isTrusted) UG.track('Power cut switch', { supply: cut ? 'cut' : 'on' });
    });
  });

  /* Counting what visitors do, for the owner's visitor statistics: calls,
     WhatsApp chats and emails, with the part of the page they came from.
     Nothing is counted until a statistics service is added (see README.md). */
  safe('counting', function () {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      var kind = /^tel:/.test(href) ? 'Call' : /wa\.me\//.test(href) ? 'WhatsApp' : /^mailto:/.test(href) ? 'Email' : '';
      if (!kind) return;
      var part = a.closest('section[id], header, footer, .dock');
      UG.track(kind, { from: part ? (part.id || part.className.split(' ')[0] || part.tagName.toLowerCase()) : 'page' });
    });
  });

  /* The chart and the photos, the first time each is seen. --------------- */

  safe('reveal', function () {
    var items = UG.qsa('[data-chart], [data-reveal]');
    /* after a change of language they have been seen already */
    if (UG.arrived || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-seen'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-seen');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -14% 0px' });
    items.forEach(function (el) {
      /* anything already on screen, or above it, shows at once */
      if (el.getBoundingClientRect().top < window.innerHeight * 0.86) el.classList.add('is-seen');
      else io.observe(el);
    });
  });

  /* Steps: the line fills as you read down, and each number darkens once it
     is passed. -------------------------------------------------------------- */

  safe('steps', function () {
    var tl = UG.qs('[data-tl]');
    if (!tl) return;
    var steps = UG.qsa('.tl-step', tl).map(function (s) { return { el: s, n: UG.qs('.tl-n', s) }; });
    var near = false;
    UG.watch(tl, function (on) { near = on; if (on) queue(); }, '20% 0px 20% 0px');
    onScroll(function () {
      if (!near) return;
      var mark = window.innerHeight * 0.62;
      var first = steps[0].n.getBoundingClientRect(), last = steps[steps.length - 1].n.getBoundingClientRect();
      var top = first.top + first.height / 2, end = last.top + last.height / 2;
      tl.style.setProperty('--p', u.clamp((mark - top) / Math.max(1, end - top), 0, 1).toFixed(4));
      steps.forEach(function (s) {
        var r = s.n.getBoundingClientRect();
        s.el.classList.toggle('is-past', r.top + r.height / 2 <= mark);
      });
    });
  });

  /* Plan dock: the plan stays at hand once the card has gone by, and steps
     aside at the contact section, where the form carries the plan. -------- */

  safe('dock', function () {
    var dock = UG.qs('[data-dock]');
    var card = UG.qs('.plan');
    var contact = UG.qs('#contact');
    if (!dock || !card) return;
    onScroll(function () {
      var vh = window.innerHeight;
      var past = card.getBoundingClientRect().bottom < 0;
      var atContact = contact ? contact.getBoundingClientRect().top < vh * 0.85 : false;
      var show = past && !atContact && !menuOpen;
      if (dock.classList.contains('is-on') !== show) dock.classList.toggle('is-on', show);
    });
  });

  /* Enquiry form: it writes the message out and opens WhatsApp, or the
     visitor's email, with it. Nothing is sent from the page itself. ------ */

  safe('form', function () {
    var form = UG.qs('#ask');
    if (!form) return;
    var field = function (n) { return form.elements[n]; };
    var needed = ['name', 'place'];

    /* the messages are written in only when needed, so the page never shows
       them before a visitor has tried to send the form */
    var errText = { name: t.errName, place: t.errPlace };
    function showError(n, on) {
      var el = field(n), err = UG.qs('#ask-' + n + '-err');
      if (on) el.setAttribute('aria-invalid', 'true');
      else el.removeAttribute('aria-invalid');
      if (!err) return;
      err.textContent = on ? errText[n] : '';
      err.hidden = !on;
    }

    function check() {
      var first = null;
      needed.forEach(function (n) {
        var bad = !field(n).value.trim();
        showError(n, bad);
        if (bad && !first) first = field(n);
      });
      if (first) first.focus();
      return !first;
    }

    function message() {
      var lines = [
        t.askHello,
        t.askName + field('name').value.trim(),
        t.askPlace + field('place').value.trim(),
        t.askNeed + field('need').value
      ];
      var p = UG.plan && UG.plan.calc();
      var box = UG.qs('.check', form);
      if (p && !p.none && field('plan').checked && !(box && box.hidden)) {
        lines.push(t.askPlan + UG.plan.line(p));
      }
      var note = field('msg').value.trim();
      if (note) lines.push('', note);
      return lines.join('\n');
    }

    /* A new tab keeps this page open behind WhatsApp on a laptop; on a phone
       the WhatsApp app takes over. If the browser blocks the tab, go there. */
    function go(url) {
      var w = window.open(url, '_blank');
      if (w) { try { w.opener = null; } catch (e) { /* ignore */ } }
      else window.location.href = url;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!check()) return;
      UG.track('Site visit form', { via: 'WhatsApp', need: field('need').value });
      go(UG.wa(message()));
    });

    var mailBtn = UG.qs('[data-mail]', form);
    if (mailBtn) {
      mailBtn.addEventListener('click', function () {
        if (!check()) return;
        UG.track('Site visit form', { via: 'Email', need: field('need').value });
        window.location.href = 'mailto:' + UG.MAIL +
          '?subject=' + encodeURIComponent(t.askSubject + field('place').value.trim()) +
          '&body=' + encodeURIComponent(message());
      });
    }

    /* an error clears as soon as the field is filled in */
    needed.forEach(function (n) {
      field(n).addEventListener('input', function () {
        if (field(n).value.trim()) showError(n, false);
      });
    });

    /* for tests: the message the form would send */
    UG.form = { message: message };
  });

  /* Sunlight on the hero's panels. The opening is all in the styles; here it
     is told when the roof photo is ready. Afterwards the glint is the
     visitor's: it lies along the panels under the mouse, or crosses them as
     the page is scrolled. It only runs while it has somewhere to go. ------ */

  safe('sunlight', function () {
    var hero = UG.qs('.hero'), roof = UG.qs('.roof'), img = UG.qs('.roof-img'), beam = UG.qs('.roof-glass i');
    /* The band of stronger light in the opening is a second layer of the same
       photo. It is made here rather than written in the page, so the photo is
       in the page once; it asks for the same file, which the browser already
       has. It is only needed while the opening has yet to start. */
    if (img && !UG.reduced() && !UG.arrived && !root.classList.contains('is-lit')) {
      var sun = img.cloneNode(false);
      sun.className = 'roof-sun';
      sun.alt = '';
      sun.setAttribute('aria-hidden', 'true');
      sun.removeAttribute('fetchpriority');
      img.after(sun);
    }
    var lit = function () { root.classList.add('is-go', 'is-lit'); };
    if (img && img.decode) img.decode().then(lit, lit); else lit();
    if (!beam || UG.reduced()) return;

    /* where the lines between the panels meet, as a part of the photo's size,
       and how far the beam turns from the left edge of the panels to the right */
    var X = 0.527, Y = -0.226, LEFT = 58, RIGHT = -56;
    var mouse = null, over = false, at = null, goal = LEFT, on = false, raf = 0, last = 0;

    function aim() {
      if (!mouse) {
        var far = u.clamp(window.scrollY / (hero.offsetHeight * 0.75), 0, 1);
        goal = LEFT + (RIGHT - LEFT) * far;
        on = far > 0 && far < 1;
        return;
      }
      var r = roof.getBoundingClientRect();
      var dx = mouse.x - (r.left + r.width * X), dy = mouse.y - (r.top + r.height * Y);
      goal = u.clamp(Math.atan2(-dx, Math.max(dy, 1)) * 180 / Math.PI, RIGHT, LEFT);
      on = over;
    }
    function step(now) {
      raf = 0;
      aim();
      var dt = Math.min(now - last, 50); last = now;
      if (at === null) at = mouse ? goal + 10 : goal;
      at += (goal - at) * (1 - Math.exp(-dt / 160));
      if (Math.abs(goal - at) < 0.03) at = goal;
      beam.style.transform = 'rotate(' + at.toFixed(2) + 'deg)';
      beam.style.opacity = on ? 1 : 0;
      if (at !== goal) raf = requestAnimationFrame(step);
    }
    function go() {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
    function start() {
      hero.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        mouse = { x: e.clientX, y: e.clientY }; over = true;
        go();
      });
      hero.addEventListener('pointerleave', function () { over = false; if (mouse) go(); });
      window.addEventListener('scroll', function () { if (window.scrollY < hero.offsetHeight) go(); }, { passive: true });
    }
    /* the opening first, then the visitor */
    var opening = beam.getAnimations ? beam.getAnimations()[0] : null;
    if (opening) opening.finished.then(start, start); else start();

    UG.sun = { go: go, state: function () { return { at: at, goal: goal, on: on, running: !!raf }; } };
  });

  /* The free estimate sits beside the hero's button. On laptops the roof is
     beside the words, and where the window is too narrow for the line to
     stay clear of the tiles there, it moves under the button, and if it
     would still touch them, it wraps short of them. The roof's edge is a
     slant, so it is followed point by point: EDGE gives, from the top of
     the roof photo (0) to its foot (1), where the tiles begin, as a share
     of the photo's width, measured from the photo itself. The roof and the
     line are measured without their rise in the opening, so the line is
     placed for where both come to rest. -------------------------------- */

  safe('hero fit', function () {
    var hero = UG.qs('.hero'), note = UG.qs('.hero-note'), roof = UG.qs('.roof');
    if (!hero || !note || !roof) return;
    var EDGE = [[0, .634], [.225, .3425], [.325, .3085], [.35, .2815], [1, .006]];
    function tiles(y) {
      var h = hero.getBoundingClientRect(),
          t = (y - h.top - roof.offsetTop) / roof.offsetHeight, i = 1;
      if (t <= 0) return Infinity;
      t = Math.min(t, 1);
      while (EDGE[i][0] < t) i++;
      var a = EDGE[i - 1], b = EDGE[i];
      return h.left + roof.offsetLeft + (a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0])) * roof.offsetWidth;
    }
    /* how far the line stays clear of the tiles, where it comes to rest;
       the roof widens towards its foot, so its lowest point is the tightest */
    function room(el) {
      var b = el.getBoundingClientRect(), m = getComputedStyle(el).transform, dy = 0;
      if (m && m !== 'none' && window.DOMMatrixReadOnly) dy = new DOMMatrixReadOnly(m).m42;
      return tiles(b.bottom - dy) - 24 - b.right;
    }
    function fit() {
      hero.classList.remove('is-stack');
      note.style.maxWidth = '';
      if (room(note) >= 0) return;
      hero.classList.add('is-stack');
      for (var n = 0; n < 3 && room(note) < 0; n++) {
        note.style.maxWidth = Math.max(160, note.getBoundingClientRect().width + room(note)) + 'px';
      }
    }
    fit();
    window.addEventListener('resize', u.debounce(fit, 120));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  });

  /* A refresh opens the page at the very top. Browsers would go back to
     wherever it was last scrolled, which could leave the headline half under
     the header. They decide that while the page is being left, so that's
     when they're told not to. The Back button still returns to the visitor's
     place. ---------------------------------------------------------------- */

  safe('opening place', function () {
    if (!('scrollRestoration' in history)) return;
    var key = 'ug-y ' + location.pathname;
    function auto() { history.scrollRestoration = 'auto'; }

    window.addEventListener('pagehide', function () {
      history.scrollRestoration = 'manual';
      try { sessionStorage.setItem(key, Math.round(window.scrollY)); } catch (e) { /* Back opens at the top */ }
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) auto(); });
    /* Back within the page, from one section to another, works as usual */
    window.addEventListener('load', function () { setTimeout(auto, 0); });

    var nav = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (!nav || nav.type !== 'back_forward') return;
    var y = parseInt(sessionStorage.getItem(key), 10);
    if (y > 200) window.scrollTo({ top: y, behavior: 'instant' });
  });

  /* Language button: the other language is a page of its own, built the same
     way, so the visitor lands on the same line with the same plan, open
     questions and half-written form. All of it is handed over inside this
     browser tab and wiped the moment the other page opens. --------------- */

  safe('language', function () {
    var link = UG.qs('[data-lang-switch]');
    var form = UG.qs('#ask'), cut = UG.qs('[data-cut]');
    var marks = function () {
      return UG.qsa('main section, main h2, main h3, main h4, main p, main li, main figure, main summary, main .st-row, main .kit-g, main .field, main .po, .foot p, .foot h2, .foot li');
    };
    var qas = UG.qsa('.qa');

    if (link) link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      var s = { plan: UG.plan && UG.plan.state, cut: cut && cut.getAttribute('aria-checked') === 'false' };
      s.open = qas.map(function (q) { return q.open; });
      if (form) s.form = {
        name: form.elements.name.value, place: form.elements.place.value, msg: form.elements.msg.value,
        need: form.elements.need.selectedIndex, plan: form.elements.plan.checked
      };
      if (window.scrollY > 8) {
        var edge = head.getBoundingClientRect().bottom;
        /* the first thing under the header, leaving out the headings and the
           photo that stay on screen while their section scrolls past */
        marks().forEach(function (m, i) {
          var r = m.getBoundingClientRect();
          if (!r.height || r.top < edge || (s.at != null && r.top >= s.top)) return;
          if (m.closest('.steps-head, .faq-head, .sys-photo, .st-headrow')) return;
          s.at = i; s.top = r.top;
        });
      }
      try { sessionStorage.setItem('ug-switch', JSON.stringify(s)); } catch (err) { /* the page still changes */ }
    });

    var had = UG.arrived;
    if (!had) return;
    if (had.cut && cut) cut.click();
    (had.open || []).forEach(function (on, i) { if (qas[i]) qas[i].open = on; });
    if (had.form && form) {
      ['name', 'place', 'msg'].forEach(function (n) { form.elements[n].value = had.form[n] || ''; });
      form.elements.need.selectedIndex = had.form.need || 0;
      form.elements.plan.checked = had.form.plan !== false;
    }
    UG.arrived = { done: true };

    var mine = -1;
    function place() {
      var m = had.at == null ? null : marks()[had.at];
      if (!m || (mine >= 0 && Math.abs(window.scrollY - mine) > 2)) return; /* the visitor has moved on */
      window.scrollTo({ top: window.scrollY + m.getBoundingClientRect().top - had.top, behavior: 'instant' });
      mine = window.scrollY;
    }
    setTimeout(function () { root.classList.remove('is-still'); }, 400);
    place();
    /* once more when the letters have loaded, as they can change the height */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  });

  /* Presses: when a press begins and ends, for the light that spreads from
     the finger (see "Taps and clicks" in styles.css). A mouse, a pen or a key
     shows at once. A finger waits a moment first, so a finger that only means
     to scroll lights nothing; if it lifts before then, the press shows as it
     lifts. Every press stays lit for a short while, so even the quickest tap
     is seen. -------------------------------------------------------------- */

  safe('presses', function () {
    var SEL = '.btn, .menu-btn, .cut-btn, .chips button, .seg button, .qa summary, .ch, .menu-links a, .check, ' +
              '.logo, .lang, .head-call, .text-link, .links a, .menu-foot a, .foot a, .dock-edit, .dock-call';
    var WAIT = 60;    /* a finger, before it lights anything (ms) */
    var LEAST = 180;  /* the shortest a press stays lit */
    var FADE = 700;   /* the light fading once let go */
    var SLOP = 10;    /* a finger moving further than this is scrolling (px) */
    var now = function () { return window.performance ? performance.now() : Date.now(); };
    var cur = null;

    function press(el, x, y) {
      var r = el.getBoundingClientRect();
      var px = x == null ? r.width / 2 : Math.min(Math.max(x - r.left, 0), r.width);
      var py = y == null ? r.height / 2 : Math.min(Math.max(y - r.top, 0), r.height);
      /* far enough to reach the furthest corner, with room for the soft edge */
      var far = Math.sqrt(Math.pow(Math.max(px, r.width - px), 2) + Math.pow(Math.max(py, r.height - py), 2));
      el.style.setProperty('--tx', px.toFixed(1) + 'px');
      el.style.setProperty('--ty', py.toFixed(1) + 'px');
      el.style.setProperty('--lmax', Math.ceil(far * 1.25 + 8) + 'px');
      clearTimeout(el.ugLift);
      el.classList.remove('is-press', 'is-lift');
      void el.offsetWidth; /* a new press starts again from the finger */
      el.classList.add('is-press');
      el.ugLit = now();
    }

    function lift(el) {
      if (!el.classList.contains('is-press')) return;
      clearTimeout(el.ugLift);
      el.ugLift = setTimeout(function () {
        el.classList.remove('is-press');
        el.classList.add('is-lift');
        el.ugLift = setTimeout(function () { el.classList.remove('is-lift'); }, FADE);
      }, Math.max(0, LEAST - (now() - el.ugLit)));
    }

    function finish(shown) {
      if (!cur) return;
      var c = cur; cur = null;
      clearTimeout(c.timer);
      if (shown && !c.lit) press(c.el, c.x, c.y);
      if (shown || c.lit) lift(c.el);
    }

    document.addEventListener('pointerdown', function (e) {
      if (e.button || !e.isPrimary) return;
      var el = e.target.closest ? e.target.closest(SEL) : null;
      finish(false);
      if (!el || el.disabled) return;
      cur = { el: el, id: e.pointerId, touch: e.pointerType === 'touch', x: e.clientX, y: e.clientY, lit: false };
      if (cur.touch) {
        cur.timer = setTimeout(function () { if (cur && cur.el === el) { press(el, cur.x, cur.y); cur.lit = true; } }, WAIT);
      } else {
        press(el, e.clientX, e.clientY);
        cur.lit = true;
      }
    }, { passive: true });

    document.addEventListener('pointermove', function (e) {
      if (!cur || e.pointerId !== cur.id) return;
      if (cur.touch) {
        if (Math.abs(e.clientX - cur.x) > SLOP || Math.abs(e.clientY - cur.y) > SLOP) finish(false);
      } else {
        /* a mouse that slides off the button lets it go */
        var r = cur.el.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) finish(false);
      }
    }, { passive: true });

    document.addEventListener('pointerup', function (e) {
      if (cur && e.pointerId === cur.id) finish(true);
    }, { passive: true });
    document.addEventListener('pointercancel', function (e) {
      if (cur && e.pointerId === cur.id) finish(false);
    }, { passive: true });

    /* Enter and the space bar light from the middle */
    var keyed = null;
    document.addEventListener('keydown', function (e) {
      if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return;
      var a = document.activeElement;
      var el = a && a.closest ? a.closest(SEL) : null;
      if (!el || (e.key === ' ' && el.tagName === 'A')) return;
      press(el, null, null);
      keyed = el;
    });
    document.addEventListener('keyup', function (e) {
      if (keyed && (e.key === 'Enter' || e.key === ' ')) { lift(keyed); keyed = null; }
    });
    window.addEventListener('blur', function () { finish(false); if (keyed) { lift(keyed); keyed = null; } });
  });

  runPainters();
  UG.booted = true;
})();
