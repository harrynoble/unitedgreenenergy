/* United Green words: every line that the scripts write on the page or into a
   message, in English and in Malayalam. The page's own language (lang on the
   html tag) decides which set is used. The words that never change are in
   index.html (English) and ml.html (Malayalam).

   p is a plan from plan.js: kw, sub, units, months, make, share, roofLo,
   roofHi; by ('units' or 'rupees') and rupees, what was typed in; save, what
   comes off a bill; costLo and costHi, the typical price after the subsidy;
   payLo and payHi, the years it takes to pay back; month, the bill now for one
   month; emiLo and emiHi, a month's loan instalment; and home, loan, over,
   none and tiny, which are true or false. */
(function () {
  'use strict';

  var UG = window.UG, num = UG.u.num;

  /* English ---------------------------------------------------------------- */

  /* 9 am, 5 pm; with minutes when there are any: 9:30 am */
  function ampm(min) {
    var h = Math.floor(min / 60) % 24, m = min % 60;
    return (h % 12 || 12) + (m ? ':' + (m < 10 ? '0' : '') + m : '') + (h < 12 ? ' am' : ' pm');
  }

  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function per(p) { return p.months === 2 ? 'every two months' : 'a month'; }

  /* a payback time to the nearest half year: 3, 3½ */
  function half(v) {
    var h = Math.round(v * 2) / 2;
    return (Math.floor(h) || '') + (h % 1 ? '½' : '');
  }

  var en = {
    label: function (by) { return by === 'rupees' ? 'Amount of your last bill' : 'Units on your last bill'; },
    chip: function (by, v, last) { return (by === 'rupees' ? '₹' : '') + num(v) + (last ? '+' : ''); },
    chipName: function (by, v, last) {
      return (by === 'rupees' ? '₹' + num(v) : num(v) + ' units') + (last ? ' or more' : '');
    },
    hint: function (p) { return p.by === 'rupees' ? 'About ' + num(p.units) + ' units' : ''; },

    /* short enough for one line in the card, beside the subsidy */
    kw: function (p) { return p.over ? '10+ kW' : p.kw + ' kW'; },
    sub: function (p) { return p.home ? '₹' + num(p.sub) : 'Not covered'; },
    roof: function (p) { return p.over ? 'Planned on site' : p.roofLo + '–' + p.roofHi + ' sq ft'; },
    make: function (p) { return p.over ? 'Planned on site' : 'About ' + num(p.make) + ' units'; },
    share: function (p) {
      if (p.over) return '';
      if (p.none) return per(p);
      if (p.share >= 95 && p.share <= 110) return per(p) + ', about as much as you use';
      if (p.share > 110) return per(p) + ', more than you use now';
      return per(p) + ', about ' + p.share + '% of what you use';
    },
    save: function (p) { return p.none ? '–' : p.over ? 'Planned on site' : 'About ₹' + num(p.save); },
    saveper: function (p) { return p.none || p.over ? '' : per(p); },
    costk: function (p) { return p.home ? 'Typical cost after subsidy' : 'Typical cost'; },
    cost: function (p) { return p.none ? '–' : p.over ? 'Planned on site' : '₹' + num(p.costLo) + '–' + num(p.costHi); },
    pay: function (p) {
      if (p.none || p.over || !p.payLo) return '';
      if (p.payLo > 20) return 'pays back slowly at this level of use';
      var a = half(p.payLo), b = half(p.payHi);
      return 'pays back in about ' + (a === b ? a : a + ' to ' + b) + (a === b && a === '1' ? ' year' : ' years');
    },
    note: function (p) {
      if (p.none) return 'The smallest system we fit. Type in your last bill to size one for you.';
      if (p.over) return 'A system this size is planned on site, after we have seen the roof and the connection.';
      if (!p.home) return 'A business pays KSEB more for each unit than a home does on most bills, so every unit the panels make saves more. The home subsidy doesn’t apply, and we confirm the size and price at a site visit.';
      if (p.tiny) return 'The smallest system we fit. It will make more than you use now, and we confirm the price at a site visit.';
      return 'The fixed charge and meter rent stay on the bill. Costs are typical for an on-grid system in Kerala, and we confirm yours at a site visit.';
    },
    emi: function (p) {
      if (p.none) return '';
      if (!p.home) return 'Loans under the scheme are for homes. Banks lend to businesses at their own rates.';
      if (!p.loan) return 'Above 3 kW, banks lend at their home-loan rates, and you pay 20% of the price yourself.';
      return 'On a ' + p.kw + ' kW plan, a 10-year loan for 90% of a typical price comes to about ₹' + num(p.emiLo) + '–' + num(p.emiHi) +
        ' a month, against a KSEB bill of about ₹' + num(p.month) + ' a month now.';
    },
    /* "a 2 kW system for a home using about 480 units every two months" */
    line: function (p) {
      if (p.none) return '';
      return 'a ' + (p.over ? 'system of over 10 kW' : p.kw + ' kW system') + ' for ' +
        (p.home ? 'a home' : 'a business') + ' using about ' + num(p.units) + ' units ' + per(p);
    },
    wa: function (p) {
      if (p.none) return 'Hello United Green Energy. I’d like to ask about rooftop solar for my ' +
        (p.home ? 'home' : 'business') + '. My place: ';
      var span = p.months === 2 ? 'two months' : 'one month';
      return 'Hello United Green Energy. ' +
        (p.by === 'rupees'
          ? 'My KSEB bill is about ₹' + num(p.rupees) + ' for ' + span + ', about ' + num(p.units) + ' units'
          : 'My KSEB bill shows about ' + num(p.units) + ' units for ' + span) +
        ', for ' + (p.home ? 'a home' : 'a business') +
        '. Your website suggests ' + (p.over ? 'a system of over 10 kW' : 'about ' + p.kw + ' kW') +
        '. I’d like a site visit. My place: ';
    },
    speak: function (p) {
      return (p.none ? 'No bill entered. ' : p.by === 'rupees' ? en.hint(p) + '. ' : '') +
        'System ' + (p.over ? 'over 10 kW' : en.kw(p)) + '. Subsidy ' + en.sub(p) + '. ' +
        (p.none || p.over ? '' : 'The bill falls by about ₹' + num(p.save) + ' ' + per(p) + '. ' +
          en.costk(p) + ' ₹' + num(p.costLo) + ' to ₹' + num(p.costHi) + '. ') +
        'Roof ' + en.roof(p).replace('–', ' to ') + '. ' +
        (p.over ? '' : 'Makes about ' + num(p.make) + ' units ' + per(p) + '.');
    },

    chartPlan: 'Your plan: ',
    chartGets: ', which gets ',
    chartMost: ', the most a home can get',
    chartBusiness: 'Your plan is for a business, and PM Surya Ghar covers homes only.',
    dockSub: function (p) { return p.home ? '₹' + num(p.sub) + ' back' : 'For a business'; },

    openUntil: function (min) { return 'Open now until ' + ampm(min); },
    opensToday: function (min) { return 'Opens today at ' + ampm(min); },
    /* day: 0 to 6 from Sunday, or -1 for tomorrow */
    closedUntil: function (sunday, day, min) {
      return (sunday ? 'Closed on Sundays' : 'Closed now') + ', open ' + (day < 0 ? 'tomorrow' : DAY[day]) + ' at ' + ampm(min);
    },
    closed: 'Closed now',

    cutOn: 'Power cut. On-grid switches off for safety, the hybrid runs on its battery and off-grid carries on.',
    cutOff: 'KSEB supply is on, and all three systems are running.',

    askHello: 'Hello United Green Energy. I’d like a site visit.',
    askName: 'Name: ',
    askPlace: 'Place: ',
    askNeed: 'I need: ',
    askPlan: 'My plan from your website: ',
    askSubject: 'Site visit at ',
    errName: 'Please tell us your name.',
    errPlace: 'Please tell us your place and district.'
  };

  /* Malayalam -------------------------------------------------------------- */

  /* രാവിലെ 9, വൈകിട്ട് 5 */
  function neram(min) {
    var h = Math.floor(min / 60) % 24, m = min % 60;
    return (h < 12 ? 'രാവിലെ ' : h < 16 ? 'ഉച്ചയ്ക്ക് ' : 'വൈകിട്ട് ') +
      (h % 12 || 12) + (m ? ':' + (m < 10 ? '0' : '') + m : '');
  }

  var DIVASAM = ['ഞായറാഴ്ച', 'തിങ്കളാഴ്ച', 'ചൊവ്വാഴ്ച', 'ബുധനാഴ്ച', 'വ്യാഴാഴ്ച', 'വെള്ളിയാഴ്ച', 'ശനിയാഴ്ച'];

  function kalam(p) { return p.months === 2 ? 'രണ്ടു മാസത്തിൽ' : 'ഒരു മാസത്തിൽ'; }

  var ml = {
    label: function (by) { return by === 'rupees' ? 'കഴിഞ്ഞ ബില്ലിലെ തുക' : 'കഴിഞ്ഞ ബില്ലിലെ യൂണിറ്റ്'; },
    chip: function (by, v, last) { return (by === 'rupees' ? '₹' : '') + num(v) + (last ? '+' : ''); },
    chipName: function (by, v, last) {
      return (by === 'rupees' ? '₹' + num(v) : num(v) + ' യൂണിറ്റ്') + (last ? ' അല്ലെങ്കിൽ അതിലേറെ' : '');
    },
    hint: function (p) { return p.by === 'rupees' ? 'ഏകദേശം ' + num(p.units) + ' യൂണിറ്റ്' : ''; },
    kw: function (p) { return p.over ? '10+ കിലോവാട്ട്' : p.kw + ' കിലോവാട്ട്'; },
    sub: function (p) { return p.home ? '₹' + num(p.sub) : 'കിട്ടില്ല'; },
    roof: function (p) { return p.over ? 'നേരിട്ടു കണ്ട് തീരുമാനിക്കും' : p.roofLo + '–' + p.roofHi + ' ചതുരശ്ര അടി'; },
    make: function (p) { return p.over ? 'നേരിട്ടു കണ്ട് തീരുമാനിക്കും' : 'ഏകദേശം ' + num(p.make) + ' യൂണിറ്റ്'; },
    share: function (p) {
      if (p.over) return '';
      if (p.none) return kalam(p);
      if (p.share >= 95 && p.share <= 110) return kalam(p) + ', നിങ്ങളുടെ ഉപയോഗത്തിന് ഏതാണ്ട് തുല്യം';
      if (p.share > 110) return kalam(p) + ', ഇപ്പോഴത്തെ ഉപയോഗത്തെക്കാൾ കൂടുതൽ';
      return kalam(p) + ', നിങ്ങളുടെ ഉപയോഗത്തിന്റെ ഏകദേശം ' + p.share + '%';
    },
    save: function (p) { return p.none ? '–' : p.over ? 'നേരിട്ടു കണ്ട് തീരുമാനിക്കും' : 'ഏകദേശം ₹' + num(p.save); },
    saveper: function (p) { return p.none || p.over ? '' : kalam(p); },
    costk: function (p) { return p.home ? 'സബ്സിഡി കഴിഞ്ഞുള്ള സാധാരണ ചെലവ്' : 'സാധാരണ ചെലവ്'; },
    cost: function (p) { return p.none ? '–' : p.over ? 'നേരിട്ടു കണ്ട് തീരുമാനിക്കും' : '₹' + num(p.costLo) + '–' + num(p.costHi); },
    pay: function (p) {
      if (p.none || p.over || !p.payLo) return '';
      if (p.payLo > 20) return 'ഈ ഉപയോഗത്തിൽ മുടക്കുമുതൽ തിരിച്ചുകിട്ടാൻ ഏറെക്കാലമെടുക്കും';
      var a = half(p.payLo), b = half(p.payHi);
      return 'ഏകദേശം ' + (a === b ? a : a + '–' + b) + ' വർഷം കൊണ്ട് മുടക്കുമുതൽ തിരിച്ചുകിട്ടും';
    },
    note: function (p) {
      if (p.none) return 'ഞങ്ങൾ സ്ഥാപിക്കുന്ന ഏറ്റവും ചെറിയ സിസ്റ്റം. നിങ്ങൾക്ക് ചേരുന്നത് അറിയാൻ കഴിഞ്ഞ ബില്ലിലെ വിവരം ടൈപ്പ് ചെയ്യൂ.';
      if (p.over) return 'ഇത്രയും വലിയ സിസ്റ്റം മേൽക്കൂരയും കണക്ഷനും നേരിട്ടു കണ്ട ശേഷമാണ് തീരുമാനിക്കുക.';
      if (!p.home) return 'മിക്ക ബില്ലുകളിലും ഒരു യൂണിറ്റിന് വീടുകളെക്കാൾ കൂടുതൽ തുക സ്ഥാപനങ്ങൾ കെഎസ്ഇബിക്ക് നൽകുന്നു. അതിനാൽ പാനലുകൾ ഉൽപാദിപ്പിക്കുന്ന ഓരോ യൂണിറ്റും കൂടുതൽ ലാഭം നൽകും. വീടുകൾക്കുള്ള സബ്സിഡി ബാധകമല്ല. വലുപ്പവും വിലയും സ്ഥലം കണ്ട ശേഷം ഉറപ്പിക്കും.';
      if (p.tiny) return 'ഞങ്ങൾ സ്ഥാപിക്കുന്ന ഏറ്റവും ചെറിയ സിസ്റ്റം. ഇപ്പോഴത്തെ ഉപയോഗത്തെക്കാൾ കൂടുതൽ വൈദ്യുതി ഇതിൽ നിന്ന് കിട്ടും. വില സ്ഥലം കണ്ട ശേഷം ഉറപ്പിക്കും.';
      return 'ഫിക്സഡ് ചാർജും മീറ്റർ വാടകയും ബില്ലിൽ തുടരും. കേരളത്തിൽ ഓൺ-ഗ്രിഡ് സിസ്റ്റത്തിന് സാധാരണ വരുന്ന ചെലവാണിത്. നിങ്ങളുടേത് സ്ഥലം കണ്ട ശേഷം ഉറപ്പിക്കും.';
    },
    emi: function (p) {
      if (p.none) return '';
      if (!p.home) return 'പദ്ധതിയിലെ വായ്പ വീടുകൾക്കുള്ളതാണ്. സ്ഥാപനങ്ങൾക്ക് ബാങ്കുകൾ അവരുടെ സ്വന്തം നിരക്കിലാണ് വായ്പ നൽകുക.';
      if (!p.loan) return '3 കിലോവാട്ടിനു മുകളിൽ ബാങ്കുകൾ ഭവനവായ്പയുടെ നിരക്കിലാണ് വായ്പ നൽകുക. വിലയുടെ 20% നിങ്ങൾ തന്നെ അടയ്ക്കണം.';
      return p.kw + ' കിലോവാട്ട് പ്ലാനിന്, സാധാരണ വിലയുടെ 90% പത്തു വർഷത്തെ വായ്പയായി എടുത്താൽ മാസത്തവണ ഏകദേശം ₹' + num(p.emiLo) + '–' + num(p.emiHi) +
        ' വരും. ഇപ്പോൾ കെഎസ്ഇബി ബിൽ മാസം ഏകദേശം ₹' + num(p.month) + ' ആണ്.';
    },
    line: function (p) {
      if (p.none) return '';
      return kalam(p) + ' ഏകദേശം ' + num(p.units) + ' യൂണിറ്റ് ഉപയോഗിക്കുന്ന ' + (p.home ? 'വീടിന്' : 'സ്ഥാപനത്തിന്') +
        (p.over ? ' 10 കിലോവാട്ടിലേറെ ശേഷിയുള്ള സിസ്റ്റം' : ' ' + p.kw + ' കിലോവാട്ട് സിസ്റ്റം');
    },
    wa: function (p) {
      if (p.none) return 'നമസ്കാരം, യുണൈറ്റഡ് ഗ്രീൻ എനർജി. എന്റെ ' + (p.home ? 'വീട്ടിൽ' : 'സ്ഥാപനത്തിൽ') +
        ' പുരപ്പുറ സോളാർ സ്ഥാപിക്കുന്നതിനെക്കുറിച്ച് അറിയണമെന്നുണ്ട്. എന്റെ സ്ഥലം: ';
      var place = p.home ? 'വീട്ടിലെ' : 'സ്ഥാപനത്തിലെ';
      return 'നമസ്കാരം, യുണൈറ്റഡ് ഗ്രീൻ എനർജി. ' +
        (p.by === 'rupees'
          ? 'എന്റെ ' + place + ' കെഎസ്ഇബി ബിൽ ' + (p.months === 2 ? 'രണ്ടു മാസത്തേക്ക്' : 'ഒരു മാസത്തേക്ക്') +
            ' ഏകദേശം ₹' + num(p.rupees) + ' ആണ്, അതായത് ഏകദേശം ' + num(p.units) + ' യൂണിറ്റ്.'
          : 'എന്റെ ' + place + ' കെഎസ്ഇബി ബില്ലിൽ ' + (p.months === 2 ? 'രണ്ടു മാസത്തെ' : 'ഒരു മാസത്തെ') +
            ' ഉപയോഗം ഏകദേശം ' + num(p.units) + ' യൂണിറ്റാണ്.') +
        ' നിങ്ങളുടെ വെബ്സൈറ്റ് നിർദേശിക്കുന്നത് ' +
        (p.over ? '10 കിലോവാട്ടിലേറെ ശേഷിയുള്ള' : 'ഏകദേശം ' + p.kw + ' കിലോവാട്ടിന്റെ') +
        ' സിസ്റ്റമാണ്. സ്ഥലം കാണാൻ വരാമോ? എന്റെ സ്ഥലം: ';
    },
    speak: function (p) {
      return (p.none ? 'നിങ്ങൾ ബിൽ വിവരം ടൈപ്പ് ചെയ്തിട്ടില്ല. ' : p.by === 'rupees' ? ml.hint(p) + '. ' : '') +
        'സിസ്റ്റം ' + (p.over ? '10 കിലോവാട്ടിലേറെ' : ml.kw(p)) + '. സബ്സിഡി ' + ml.sub(p) + '. ' +
        (p.none || p.over ? '' : 'ബില്ലിൽ ' + kalam(p) + ' ഏകദേശം ₹' + num(p.save) + ' കുറയും. ' +
          ml.costk(p) + ' ₹' + num(p.costLo) + ' മുതൽ ₹' + num(p.costHi) + ' വരെ. ') +
        (p.over ? 'വേണ്ട സ്ഥലം ' + ml.roof(p) + '.'
          : 'വേണ്ട സ്ഥലം ' + p.roofLo + ' മുതൽ ' + p.roofHi + ' വരെ ചതുരശ്ര അടി. ' + kalam(p) + ' ഏകദേശം ' + num(p.make) + ' യൂണിറ്റ് ഉൽപാദിപ്പിക്കും.');
    },

    chartPlan: 'നിങ്ങളുടെ പ്ലാൻ: ',
    chartGets: ', കിട്ടുന്ന സബ്സിഡി ',
    chartMost: ', ഒരു വീടിന് കിട്ടാവുന്ന പരമാവധി തുക',
    chartBusiness: 'നിങ്ങളുടെ പ്ലാൻ സ്ഥാപനത്തിനുള്ളതാണ്. പിഎം സൂര്യഘർ സബ്സിഡി വീടുകൾക്ക് മാത്രമാണ്.',
    dockSub: function (p) { return p.home ? '₹' + num(p.sub) + ' സബ്സിഡി' : 'സ്ഥാപനത്തിന്'; },

    openUntil: function (min) { return 'ഇപ്പോൾ തുറന്നിട്ടുണ്ട്, ' + neram(min) + ' വരെ'; },
    opensToday: function (min) { return 'ഇന്ന് ' + neram(min) + 'ന് തുറക്കും'; },
    closedUntil: function (sunday, day, min) {
      return (sunday ? 'ഞായറാഴ്ച അവധി, ' : 'ഇപ്പോൾ അടച്ചിരിക്കുന്നു, ') + (day < 0 ? 'നാളെ' : DIVASAM[day]) + ' ' + neram(min) + 'ന് തുറക്കും';
    },
    closed: 'ഇപ്പോൾ അടച്ചിരിക്കുന്നു',

    cutOn: 'കറന്റ് പോയി. സുരക്ഷയ്ക്കായി ഓൺ-ഗ്രിഡ് ഓഫാകും, ഹൈബ്രിഡ് ബാറ്ററിയിൽ പ്രവർത്തിക്കും, ഓഫ്-ഗ്രിഡ് പതിവുപോലെ തുടരും.',
    cutOff: 'കെഎസ്ഇബി സപ്ലൈ ഉണ്ട്, മൂന്നു സിസ്റ്റങ്ങളും പ്രവർത്തിക്കുന്നു.',

    askHello: 'നമസ്കാരം, യുണൈറ്റഡ് ഗ്രീൻ എനർജി. സ്ഥലം കാണാൻ വരാമോ?',
    askName: 'പേര്: ',
    askPlace: 'സ്ഥലം: ',
    askNeed: 'ആവശ്യം: ',
    askPlan: 'നിങ്ങളുടെ വെബ്സൈറ്റിൽ നിന്ന് കിട്ടിയ പ്ലാൻ: ',
    askSubject: 'സ്ഥലപരിശോധന: ',
    errName: 'ദയവായി നിങ്ങളുടെ പേര് എഴുതൂ.',
    errPlace: 'ദയവായി സ്ഥലവും ജില്ലയും എഴുതൂ.'
  };

  UG.lang = /^ml/.test(document.documentElement.lang) ? 'ml' : 'en';
  UG.t = UG.lang === 'ml' ? ml : en;
  UG.words = { en: en, ml: ml };
})();
