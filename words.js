/* United Green words: every line that the scripts write on the page or into a
   message, in English and in Malayalam. The page's own language (lang on the
   html tag) decides which set is used. The words that never change are in
   index.html (English) and ml.html (Malayalam).

   p is a plan from plan.js: kw, sub, units, months, make, share, roofLo,
   roofHi, and home, over, none and tiny, which are true or false. */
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

  var en = {
    kw: function (p) { return p.over ? 'Over 10 kW' : p.kw + ' kW'; },
    sub: function (p) { return p.home ? '₹' + num(p.sub) : 'Not covered'; },
    roof: function (p) { return p.over ? 'Planned on site' : p.roofLo + '–' + p.roofHi + ' sq ft'; },
    make: function (p) { return p.over ? 'Planned on site' : 'About ' + num(p.make) + ' units'; },
    share: function (p) {
      if (p.over || p.none) return per(p);
      if (p.share >= 95 && p.share <= 110) return per(p) + ', about as much as you use';
      if (p.share > 110) return per(p) + ', more than you use now';
      return per(p) + ', about ' + p.share + '% of what you use';
    },
    note: function (p) {
      if (p.none) return 'The smallest system we fit. Type in the units from your bill to size one for you.';
      if (p.over) return 'A system this size is planned on site, after we have seen the roof and the connection.';
      if (!p.home) return 'PM Surya Ghar is for homes. Ask us what a business can claim. We confirm the size at a site visit.';
      if (p.tiny) return 'The smallest system we fit. It will make more than you use now.';
      return 'We confirm the size at a site visit.';
    },
    /* "a 2 kW system for a home using about 480 units every two months" */
    line: function (p) {
      if (p.none) return '';
      return 'a ' + (p.over ? 'system of over 10 kW' : p.kw + ' kW system') + ' for ' +
        (p.home ? 'a home' : 'a business') + ' using about ' + num(p.units) + ' units ' + per(p);
    },
    wa: function (p) {
      if (p.none) return 'Hello United Green Energy. I would like to ask about rooftop solar for my ' +
        (p.home ? 'home' : 'business') + '. My place: ';
      return 'Hello United Green Energy. My KSEB bill shows about ' + num(p.units) + ' units for ' +
        (p.months === 2 ? 'two months' : 'one month') + ', for ' + (p.home ? 'a home' : 'a business') +
        '. Your website suggests ' + (p.over ? 'a system of over 10 kW' : 'about ' + p.kw + ' kW') +
        '. I would like a site visit. My place: ';
    },
    speak: function (p) {
      return (p.none ? 'No units entered. ' : '') + 'System ' + en.kw(p) + '. Subsidy ' + en.sub(p) +
        '. Roof ' + en.roof(p).replace('–', ' to ') + '. ' +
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

    askHello: 'Hello United Green Energy. I would like a site visit.',
    askName: 'Name: ',
    askPlace: 'Place: ',
    askNeed: 'I need: ',
    askPlan: 'My plan from your website: ',
    askSubject: 'Site visit at '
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
    kw: function (p) { return p.over ? '10 കിലോവാട്ടിലേറെ' : p.kw + ' കിലോവാട്ട്'; },
    sub: function (p) { return p.home ? '₹' + num(p.sub) : 'കിട്ടില്ല'; },
    roof: function (p) { return p.over ? 'നേരിട്ടു കണ്ട് തീരുമാനിക്കും' : p.roofLo + '–' + p.roofHi + ' ചതുരശ്ര അടി'; },
    make: function (p) { return p.over ? 'നേരിട്ടു കണ്ട് തീരുമാനിക്കും' : 'ഏകദേശം ' + num(p.make) + ' യൂണിറ്റ്'; },
    share: function (p) {
      if (p.over || p.none) return kalam(p);
      if (p.share >= 95 && p.share <= 110) return kalam(p) + ', നിങ്ങളുടെ ഉപയോഗത്തിന് ഏതാണ്ട് തുല്യം';
      if (p.share > 110) return kalam(p) + ', ഇപ്പോഴത്തെ ഉപയോഗത്തെക്കാൾ കൂടുതൽ';
      return kalam(p) + ', നിങ്ങളുടെ ഉപയോഗത്തിന്റെ ഏകദേശം ' + p.share + '%';
    },
    note: function (p) {
      if (p.none) return 'ഞങ്ങൾ സ്ഥാപിക്കുന്ന ഏറ്റവും ചെറിയ സിസ്റ്റം. നിങ്ങൾക്ക് ചേരുന്നത് അറിയാൻ ബില്ലിലെ യൂണിറ്റ് ടൈപ്പ് ചെയ്യൂ.';
      if (p.over) return 'ഇത്രയും വലിയ സിസ്റ്റം മേൽക്കൂരയും കണക്ഷനും നേരിട്ടു കണ്ട ശേഷമാണ് തീരുമാനിക്കുക.';
      if (!p.home) return 'പിഎം സൂര്യഘർ വീടുകൾക്കുള്ളതാണ്. സ്ഥാപനങ്ങൾക്ക് എന്ത് ആനുകൂല്യം കിട്ടുമെന്ന് ഞങ്ങളോട് ചോദിക്കൂ. എത്ര കിലോവാട്ട് വേണമെന്ന് സ്ഥലം കണ്ട ശേഷം ഉറപ്പിക്കും.';
      if (p.tiny) return 'ഞങ്ങൾ സ്ഥാപിക്കുന്ന ഏറ്റവും ചെറിയ സിസ്റ്റം. ഇപ്പോഴത്തെ ഉപയോഗത്തെക്കാൾ കൂടുതൽ വൈദ്യുതി ഇതിൽ നിന്ന് കിട്ടും.';
      return 'എത്ര കിലോവാട്ട് വേണമെന്ന് സ്ഥലം കണ്ട ശേഷം ഉറപ്പിക്കും.';
    },
    line: function (p) {
      if (p.none) return '';
      return kalam(p) + ' ഏകദേശം ' + num(p.units) + ' യൂണിറ്റ് ഉപയോഗിക്കുന്ന ' + (p.home ? 'വീടിന്' : 'സ്ഥാപനത്തിന്') +
        (p.over ? ' 10 കിലോവാട്ടിലേറെ ശേഷിയുള്ള സിസ്റ്റം' : ' ' + p.kw + ' കിലോവാട്ട് സിസ്റ്റം');
    },
    wa: function (p) {
      if (p.none) return 'നമസ്കാരം, യുണൈറ്റഡ് ഗ്രീൻ എനർജി. എന്റെ ' + (p.home ? 'വീട്ടിൽ' : 'സ്ഥാപനത്തിൽ') +
        ' പുരപ്പുറ സോളാർ സ്ഥാപിക്കുന്നതിനെക്കുറിച്ച് അറിയണമെന്നുണ്ട്. എന്റെ സ്ഥലം: ';
      return 'നമസ്കാരം, യുണൈറ്റഡ് ഗ്രീൻ എനർജി. എന്റെ ' + (p.home ? 'വീട്ടിലെ' : 'സ്ഥാപനത്തിലെ') + ' കെഎസ്ഇബി ബില്ലിൽ ' +
        (p.months === 2 ? 'രണ്ടു മാസത്തെ' : 'ഒരു മാസത്തെ') + ' ഉപയോഗം ഏകദേശം ' + num(p.units) + ' യൂണിറ്റാണ്. നിങ്ങളുടെ വെബ്സൈറ്റ് നിർദേശിക്കുന്നത് ' +
        (p.over ? '10 കിലോവാട്ടിലേറെ ശേഷിയുള്ള' : 'ഏകദേശം ' + p.kw + ' കിലോവാട്ടിന്റെ') +
        ' സിസ്റ്റമാണ്. സ്ഥലം കാണാൻ വരാമോ? എന്റെ സ്ഥലം: ';
    },
    speak: function (p) {
      return (p.none ? 'നിങ്ങൾ യൂണിറ്റ് ടൈപ്പ് ചെയ്തിട്ടില്ല. ' : '') + 'സിസ്റ്റം ' + ml.kw(p) + '. സബ്സിഡി ' + ml.sub(p) + '. ' +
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
    askSubject: 'സ്ഥലപരിശോധന: '
  };

  UG.lang = /^ml/.test(document.documentElement.lang) ? 'ml' : 'en';
  UG.t = UG.lang === 'ml' ? ml : en;
  UG.words = { en: en, ml: ml };
})();
