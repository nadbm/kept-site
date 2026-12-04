class Component extends DCLogic {
  componentDidMount() {
    var still = false;
    try { still = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (still) { this.setState({ still: true, ms: 3500 }); return; }
    var self = this, start = Date.now();
    this.timer = setInterval(function () { self.setState({ ms: Date.now() - start }); }, 250);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  renderVals() {
    var st0 = this.state || {};
    var ms = st0.ms || 0, t = Math.floor(ms / 700);
    // hero story, same timing as fendvault.com: drop, read, file, remind; three documents, then a pause
    var T = ms % 30050, story = {}, at = '', step = '';
    for (var i = 0; i < 3; i++) {
      var S = i * 8450, live = T >= S && T < 29150;
      story['pc' + (i + 1)] = !live ? '' : [T < S + 4150 ? 'show' : 'gone', T >= S + 1500 ? 'scan' : '', T >= S + 2650 ? 'read' : ''].join(' ');
      story['tc' + (i + 1)] = live && T >= S + 4700 ? 'up' : '';
      story['rc' + (i + 1)] = live && T >= S + 5350 ? 'in' : '';
      story['mc' + (i + 1)] = live && T >= S + 6550 ? 'in' : '';
      if (T >= S) { at = '1'; step = '1'; } if (T >= S + 1500) step = '2'; if (T >= S + 4150) at = '2'; if (T >= S + 6550) { at = '3'; step = '3'; }
    }
    if (T >= 26950) { at = ''; step = ''; }
    // the sample passport always expires 90 days from today
    var M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], e = new Date(); e.setHours(12,0,0,0); e.setDate(e.getDate() + 90);
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var ed = e.getDate(), em = e.getMonth(), ey = e.getFullYear(), mrz = String(ey).slice(2) + p2(em + 1) + p2(ed), w = [7,3,1], c = 0;
    for (var j = 0; j < 6; j++) c += (+mrz[j]) * w[j % 3];
    mrz += c % 10;
    var on = function (c) { return c ? 'on' : ''; };


    var qs = ['B2917', 'alder insurance', 'T4 2025'];
    var qi = Math.floor(t / 11) % 3, k = t % 11, q = qs[qi];
    var n = Math.min(q.length, k * 3);

    var r = t % 16, shown = Math.min(4, Math.floor(r / 2));
    var noteData = [
      { m: 'MAR', d: '12', t: "Your passport expires in 3 months", b: 'Renew it before 12 March. It is in your mortgage packet.', c: '#9A5B00', bg: '#FBF6E6', bd: '#E8DDB8' },
      { m: 'NOV', d: '30', t: 'The Honda CR-V insurance has expired', b: 'Add the renewed policy and Fend will file it under the car.', c: '#C2352B', bg: '#FBEFEC', bd: '#EDCFC9' },
      { m: 'JAN', d: '31', t: 'The Unit 5 lease ends in 60 days', b: 'Time to renew or give notice.', c: '#1C1B18', bg: '#FDFCF9', bd: '#DDDAD0' },
      { m: 'FEB', d: '28', t: 'Tax slips are on their way', b: 'T4 slips for 2026 are expected by the end of February.', c: '#1C1B18', bg: '#FDFCF9', bd: '#DDDAD0' }
    ];
    var notes = noteData.map(function (x, i) { return Object.assign({}, x, { cls: 'on sv' }); });

    var days = [];
    for (var i = 0; i < 35; i++) {
      var label = (i >= 1 && i <= 31) ? String(i) : '';
      var st = '', dot = 'transparent';
      if (i === 1) { st = 'background:#2F3E46;color:#F7F5EF;'; dot = '#F7F5EF'; }
      if (i === 2) { dot = '#D9860B'; st = 'background:#FBF6E6;'; }
      if (i === 10 || i === 31) dot = '#2F3E46';
      if (!label) st = 'opacity:0;';
      days.push({ n: label, st: st, dot: dot });
    }

    var p = t % 18;
    var stubNew = p >= 11;
    var items = [
      { sub: true, name: 'Identity' },
      { name: 'Passport', use: 'Valid until 12 Mar 2027', who: 'Claire Bennett', st: 'Ready', k: 'ok', ic: '#5B57D6' },
      { name: "Driver's licence", use: 'Valid until 2 Dec 2026', who: 'Daniel Bennett', st: 'Expires tomorrow', k: 'amb', ic: '#5B57D6' },
      { sub: true, name: 'Income' },
      { name: 'T4 slip, 2025', use: 'Tax year 2025', who: 'Claire Bennett', st: 'Ready', k: 'ok', ic: '#84932F' },
      { name: 'Notice of assessment, 2025', use: 'Issued 28 May 2026', who: 'Daniel Bennett', st: 'Ready', k: 'ok', ic: '#84932F' },
      { name: 'Latest pay stub', use: stubNew ? 'Pay stub, 30 Nov 2026' : 'Pay stub, Aug 2026', who: 'Claire Bennett', st: stubNew ? 'Ready' : 'Too old', k: stubNew ? 'ok' : 'red', ic: '#2F935E', stub: true },
      { sub: true, name: 'Property' },
      { name: 'Property tax bill', use: 'Valid until 1 Mar 2027', who: '14 Alder Street', st: 'Ready', k: 'ok', ic: '#84932F' },
      { name: 'Home insurance', use: 'Valid until 14 Feb 2027', who: '14 Alder Street', st: 'Ready', k: 'ok', ic: '#3F7BE0' },
      { name: 'Mortgage statement, 2025', use: 'Tax year 2025', who: '14 Alder Street', st: 'Ready', k: 'ok', ic: '#84932F' }
    ];
    var idx = 0, segs = [], readyN = 0;
    var pkt = items.map(function (x) {
      if (x.sub) return { sub: true, row: false, name: x.name };
      idx++;
      var visible = p >= idx;
      if (visible && x.k === 'ok') readyN++;
      segs.push({ c: !visible ? '' : (x.k === 'ok' ? 'ok' : (x.k === 'amb' ? 's' : 'r')) });
      return { sub: false, row: true, name: x.name, use: x.use, who: x.who, st: x.st, ic: x.ic,
        cls: (visible ? 'on ' : '') + x.k, flash: x.stub && p >= 11 && p < 13 ? 'flash' : '' };
    });



    // ---------- section 03: a working copy of the Documents view ----------
    var self = this, A = st0.ap || {};
    var setAp = function (patch) { self.setState({ ap: Object.assign({}, (self.state && self.state.ap) || {}, { touched: true }, patch) }); };
    var say = function (msg) { setAp({ toast: msg, toastAt: (self.state && self.state.ms) || 0 }); };
    var view = A.view || 'docs', tab = A.tab || 'all', q = A.q || '', gb = A.gb || 'tab';
    var closed = A.closed || {}, checked = A.checked || {}, opened = A.opened || {}, sel = A.sel || null;
    var reviewLeft = A.review || ['r1', 'r2'], calPending = A.calPending === undefined ? true : A.calPending;
    var setts = A.setts || { touch: true, notif: true, watch: false };
    var IC = { idc: 'M2.5 4h11v8h-11zM6.6 7.1a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0zM4.2 10.2c.2-.8.7-1.2 1.3-1.2s1.1.4 1.3 1.2M9.2 7h2.6M9.2 9.4h2.6', pass: 'M4 2.5h8v11H4zM10 7a2 2 0 11-4 0 2 2 0 014 0zM6.5 11.2h3',
      cash: 'M2.5 4.5h11v7h-11zM9.5 8a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM4.5 6.5v.01M11.5 9.5v.01', tax: 'M4 12L12 4M5 5.2v.01M11 10.8v.01', shield: 'M8 2.5l4.5 1.6v3.4c0 2.7-1.8 4.8-4.5 6-2.7-1.2-4.5-3.3-4.5-6V4.1zM6.2 8l1.3 1.3 2.4-2.6',
      car: 'M2.5 11V8.5l1.5-4h8l1.5 4V11zM4.5 11v1.5M11.5 11v1.5M4.8 8.5v.01M11.2 8.5v.01', bolt: 'M4 2.5h8v11l-1.3-1-1.4 1-1.3-1-1.3 1-1.4-1-1.3 1zM8.6 4.8L6.6 8h2.8l-2 3.2', doc: 'M4 2.5h5.5L12 5v8.5H4zM9.5 2.5V5H12M6 11.5V9l2-1.6L10 9v2.5z' };
    var CAT = { Identity: '#5B57D6', Income: '#2F935E', Tax: '#84932F', Insurance: '#3F7BE0', Vehicle: '#5C7088', Bills: '#B94F7A' };
    var TABS = [
      { id: 'claire', name: 'Claire Bennett', c: '#D44C47', icon: 'M8 8a3 3 0 100-6 3 3 0 000 6zM2.5 14c0-3 2.5-4.8 5.5-4.8s5.5 1.8 5.5 4.8z' },
      { id: 'alder', name: '14 Alder Street', c: '#B04A6E', icon: 'M8 1.8L1.8 7.2V14h4.4v-4h3.6v4h4.4V7.2z' },
      { id: 'crv', name: 'Honda CR-V', c: '#3F8F62', icon: 'M3.6 3.5h8.8l1.6 4.2V13h-2v-1.5H4V13H2V7.7zM4.6 5l-.9 2.5h8.6L11.4 5z' }];
    var TN = {}; TABS.forEach(function (x) { TN[x.id] = x; });
    var D = [
      { id: 'c3', tab: 'claire', name: 'Health card', cat: 'Identity', ic: IC.idc, issued: '—', valid: '4 Nov 2026', rel: 'Expired 1 month ago', tone: 'red', k: -29, label: 'HEALTH CARD', sum: 'Ontario health card for CLAIRE A BENNETT. Version code AB, expired 2026-11-04. Renew at a ServiceOntario centre.', rem: 'Reminder sent 4 Sep 2026' },
      { id: 'h1', tab: 'crv', name: 'Car insurance', cat: 'Insurance', ic: IC.shield, issued: '30 Nov 2025', valid: '30 Nov 2026', rel: 'Expired 3 days ago', tone: 'red', k: -3, label: 'AUTO POLICY', sum: 'Alderpoint Mutual auto policy AU-5520-918 for a 2022 Honda CR-V, named insured Claire Bennett. Ended 2026-11-30.', rem: 'Reminder sent 1 Oct 2026' },
      { id: 'h2', tab: 'crv', name: 'Vehicle registration', cat: 'Vehicle', ic: IC.car, issued: '9 Jan 2026', valid: '9 Jan 2027', rel: 'in 5 weeks', tone: 'amb', k: 37, label: 'REGISTRATION', sum: 'Ontario vehicle permit for plate CBRV 204, 2022 Honda CR-V, VIN ending 41187. Renew by 2027-01-09.', rem: 'Reminder on 10 Dec 2026' },
      { id: 'a1', tab: 'alder', name: 'Home insurance', cat: 'Insurance', ic: IC.shield, issued: '14 Feb 2026', valid: '14 Feb 2027', rel: 'in 2 months', tone: '', k: 73, label: 'HOME POLICY', sum: 'Homeowner policy HO-7741-220 for 14 Alder Street. Dwelling limit $640,000, liability $2,000,000.', rem: 'Reminder on 16 Dec 2026' },
      { id: 'a2', tab: 'alder', name: 'Property tax bill', cat: 'Tax', ic: IC.tax, issued: '2 Feb 2026', valid: '1 Mar 2027', rel: 'in 3 months', tone: '', k: 88, label: 'TAX BILL', sum: 'City property tax bill for 14 Alder Street, roll 1908-220-410. Final instalment due 2027-03-01.', rem: 'Reminder on 15 Feb 2027' },
      { id: 'c1', tab: 'claire', name: 'Passport', cat: 'Identity', ic: IC.pass, issued: '12 Mar 2017', valid: '12 Mar 2027', rel: 'in 3 months', tone: '', k: 99, label: 'PASSPORT', sum: 'Utopian passport UT4829107 for CLAIRE ANNE BENNETT, born 1988-03-14. Expires 2027-03-12.', rem: 'Reminder on 12 Jun 2026, done' },
      { id: 'c2', tab: 'claire', name: "Driver's licence", cat: 'Identity', ic: IC.idc, issued: '12 Apr 2024', valid: '12 Apr 2029', rel: 'in 2 yr 4 mo', tone: '', k: 860, label: "DRIVER'S LICENCE", sum: "Ontario driver's licence, class G, for CLAIRE A BENNETT. Number B2917-40618-50322, expires 2029-04-12.", rem: 'Reminder on 12 Feb 2029' },
      { id: 'c4', tab: 'claire', name: 'Pay stubs', cat: 'Income', ic: IC.cash, issued: '30 Nov 2026', issuedSub: 'latest', valid: "Doesn't expire", rel: '', tone: 'mut', k: 9999, label: 'PAY STATEMENT', sum: 'Six pay statements from Northwind Health for Claire Bennett, the latest for 16 to 30 Nov 2026, net $2,914.06.', rem: 'No reminder', kids: [['c4a', 'Pay stub, 30 Nov 2026'], ['c4b', 'Pay stub, 15 Nov 2026'], ['c4c', 'Pay stub, 31 Oct 2026']], count: 6, path: 'Claire Bennett / Income / Pay stubs /' },
      { id: 'c5', tab: 'claire', name: 'T4 slip, 2025', cat: 'Tax', ic: IC.tax, issued: '28 Feb 2026', valid: "Doesn't expire", rel: '', tone: 'mut', k: 9999, label: 'T4 SLIP', sum: 'T4 statement of remuneration for 2025 from Northwind Health. Employment income $81,220.00.', rem: 'No reminder' },
      { id: 'a3', tab: 'alder', name: 'Mortgage statement, 2025', cat: 'Tax', ic: IC.doc, issued: '15 Jan 2026', valid: "Doesn't expire", rel: '', tone: 'mut', k: 9999, label: 'STATEMENT', sum: 'Annual mortgage statement for 14 Alder Street, balance $412,880.12 at 31 Dec 2025.', rem: 'No reminder' },
      { id: 'a4', tab: 'alder', name: 'Hydro bills', cat: 'Bills', ic: IC.bolt, issued: '27 Nov 2026', issuedSub: 'latest', valid: "Doesn't expire", rel: '', tone: 'mut', k: 9999, label: 'HYDRO BILL', sum: 'Monthly hydro bills for 14 Alder Street, account 4471-0932. Latest $96.40, due 15 Dec 2026.', rem: 'No reminder', kids: [['a4a', 'Hydro bill, November'], ['a4b', 'Hydro bill, October'], ['a4c', 'Hydro bill, September']], count: 11, path: '14 Alder Street / Bills / Hydro /' }
    ];
    var byId = {};
    D.forEach(function (d) { d.file = d.path || (TN[d.tab].name + ' - ' + d.name + (d.k < 9999 ? ' - exp ' : ' - dated ') + d.valid + '.pdf'); byId[d.id] = d;
      (d.kids || []).forEach(function (k) { byId[k[0]] = Object.assign({}, d, { id: k[0], name: k[1], kids: null, issuedSub: '', file: TN[d.tab].name + ' - ' + k[1] + '.pdf', count: 0 }); }); });
    var nDocs = function (t) { return D.filter(function (d) { return t === 'all' || d.tab === t; }).reduce(function (n, d) { return n + (d.count || 1); }, 0); };
    var ql = q.trim().toLowerCase();
    var match = function (d) { return !ql || (d.name + ' ' + d.file + ' ' + d.sum + ' ' + d.cat + ' ' + TN[d.tab].name).toLowerCase().indexOf(ql) >= 0; };
    var shown = D.filter(function (d) { return (tab === 'all' || d.tab === tab) && match(d); });
    var groups = [];
    if (gb === 'none') groups = [{ key: '', rows: shown }];
    else if (gb === 'tab') groups = TABS.map(function (t) { return { key: t.id, name: t.name, c: t.c, rows: shown.filter(function (d) { return d.tab === t.id; }) }; });
    else groups = Object.keys(CAT).map(function (c) { return { key: c, name: c, c: CAT[c], rows: shown.filter(function (d) { return d.cat === c; }) }; });
    groups = groups.filter(function (g) { return g.rows.length; });
    var items = [];
    var rowItem = function (d, child) {
      var isOpen = !!opened[d.id];
      return { isGroup: false, isRow: true, name: d.name, file: d.file, cat: d.cat, issued: d.issued, issuedSub: d.issuedSub || '', valid: d.valid, rel: d.rel, tone: d.tone, icon: d.ic, ic: CAT[d.cat],
        folded: !!d.kids, count: d.count || '', chevCls: isOpen ? 'open' : '', checked: !!checked[d.id], cbCls: checked[d.id] ? 'on' : '',
        cls: (child ? 'child ' : '') + (sel === d.id ? 'sel' : ''),
        check: function () { var c = Object.assign({}, checked); if (c[d.id]) delete c[d.id]; else c[d.id] = true; setAp({ checked: c }); },
        pick: function () { var o = Object.assign({}, opened); if (d.kids) o[d.id] = !o[d.id]; setAp({ sel: sel === d.id && !d.kids ? null : d.id, opened: o }); } };
    };
    groups.forEach(function (g) {
      var isClosed = !!closed[g.key];
      if (gb !== 'none') {
        var expired = g.rows.filter(function (d) { return d.tone === 'red'; }).length;
        items.push({ isGroup: true, isRow: false, name: g.name, c: g.c, gcls: isClosed ? 'closed' : '', open: !isClosed,
          sub: g.rows.reduce(function (n, d) { return n + (d.count || 1); }, 0) + (expired ? ' · ' + expired + ' expired' : ''),
          toggle: function () { var c = Object.assign({}, closed); c[g.key] = !c[g.key]; setAp({ closed: c }); } });
      }
      if (!isClosed) g.rows.slice().sort(function (x, y) { return x.k - y.k; }).forEach(function (d) {
        items.push(rowItem(d, false));
        if (d.kids && opened[d.id]) d.kids.forEach(function (k) { items.push(rowItem(byId[k[0]], true)); });
      });
    });
    var allClosed = groups.length && groups.every(function (g) { return closed[g.key]; });
    var nChecked = Object.keys(checked).length, sd = byId[sel];
    var VIEWS = [['docs', 'Documents', 'M4 2.5h5.5L12 5v8.5H4zM9.5 2.5V5H12M6 8h4M6 10.5h3'], ['review', 'To review', 'M2.5 9.5l2-6h7l2 6v4h-11zM2.5 9.5h3.2l.8 1.5h3l.8-1.5h3.2'], ['packets', 'Packets', 'M2.5 4.5h4l1.2 1.5h5.8v7h-11z'], ['settings', 'Settings', 'M8 10a2 2 0 100-4 2 2 0 000 4zM8 1.8v1.7M8 12.5v1.7M1.8 8h1.7M12.5 8h1.7M3.6 3.6l1.2 1.2M11.2 11.2l1.2 1.2M3.6 12.4l1.2-1.2M11.2 4.8l1.2-1.2']];
    var badge = { docs: '', review: reviewLeft.length || '', packets: 2, settings: calPending ? 1 : '' };
    var RV = { r1: { title: 'Passport · Claire Bennett', read: 'Valid until 3 Nov 2036. Replaces the one that expires 12 Mar 2027.', icon: IC.pass, ic: CAT.Identity, to: 'Claire Bennett' },
               r2: { title: 'Hydro bill, December · 14 Alder Street', read: 'Issued 2 Dec 2026, $101.12 due 16 Jan 2027. Folds into Hydro bills.', icon: IC.bolt, ic: CAT.Bills, to: '14 Alder Street' } };
    var SET = [['touch', 'Lock Fend with Touch ID', 'Ask for Touch ID or your password when Fend opens'], ['notif', 'Renewal reminders', 'Add reminders to the Family calendar'], ['watch', 'Watch the Downloads folder', 'Offer to file new PDFs as they arrive']];
    var toastOn = A.toast && (ms - (A.toastAt || 0)) < 2600;
    var apVals = {
      apViews: VIEWS.map(function (v) { return { name: v[1], icon: v[2], cls: view === v[0] ? 'on' : '', hasBadge: !!badge[v[0]], badge: String(badge[v[0]]), badgeCls: v[0] === 'settings' ? 'rd' : '', pick: function () { setAp({ view: v[0] }); } }; }),
      apIsDocs: view === 'docs', apIsReview: view === 'review', apIsPackets: view === 'packets', apIsSettings: view === 'settings',
      apSheetStyle: view === 'docs' ? '' : 'border-radius:10px', apNotDocs: view !== 'docs',
      apTabs: [{ id: 'all', name: 'Everyone', c: '#4A4945', icon: 'M1.8 3.5h4.6l1.3 1.6h6.5V13H1.8z' }].concat(TABS).map(function (t) { return { name: t.name, c: t.c, icon: t.icon, n: nDocs(t.id), cls: tab === t.id ? 'on' : '', pick: function () { setAp({ tab: t.id }); } }; }),
      apGroupBy: [['tab', 'Tab'], ['cat', 'Category'], ['none', 'Nothing']].map(function (g) { return { name: g[1], cls: gb === g[0] ? 'on' : '', pick: function () { setAp({ gb: g[0], closed: {} }); } }; }),
      apQ: q, apOnQ: function (e) { setAp({ q: e.target.value }); },
      apItems: items, apEmpty: !items.length,
      apCollapseLabel: allClosed ? 'Expand all' : 'Collapse all',
      apToggleAll: function () { var c = {}; if (!allClosed) groups.forEach(function (g) { c[g.key] = true; }); setAp({ closed: c }); },
      apAnyChecked: nChecked > 0, apNoneChecked: nChecked === 0, apNChecked: nChecked,
      apFootText: items.filter(function (x) { return x.isRow; }).length + ' rows · ' + nDocs(tab) + ' documents · Soonest expiry first',
      apAddToPacket: function () { say(nChecked + ' added to the Mortgage application packet'); setAp({ checked: {} }); },
      apExport: function () { say('Exported ' + nChecked + ' documents as one PDF'); },
      apClear: function () { setAp({ checked: {} }); },
      apHasSel: !!sd, apNoSel: !sd,
      sdLabel: sd ? sd.label : '', sdName: sd ? sd.name : '', sdTab: sd ? TN[sd.tab].name : '', sdTabC: sd ? TN[sd.tab].c : '', sdCat: sd ? sd.cat : '', sdCatC: sd ? CAT[sd.cat] : '',
      sdValid: sd ? sd.valid : '', sdTone: sd ? sd.tone : '', sdIssued: sd ? sd.issued : '', sdReminder: sd ? sd.rem : '', sdFile: sd ? sd.file : '', sdSummary: sd ? sd.sum : '',
      apCloseSel: function () { setAp({ sel: null }); },
      apEdit: function () { say('Edit lets you fix the name, tab, category or dates'); },
      apOpen: function () { say('Opens ' + (sd ? sd.name : 'the file') + ' in Preview'); },
      apFinder: function () { say('Shows the PDF in your Fend folder in Finder'); },
      apCopy: function () { say('Copied the file, ready to attach to an email'); },
      apReminder: function () { say(sd && sd.rem !== 'No reminder' ? 'Opens the reminder in Calendar' : "This one doesn't expire, so there's no reminder"); },
      apImport: function () { say('Choose a PDF or photo, or drop it on the window'); },
      apNewTab: function () { say('Add a person, home, car, business or pet'); },
      apReview: reviewLeft.map(function (id) { var r = RV[id]; return { title: r.title, read: r.read, icon: r.icon, ic: r.ic,
        ok: function () { setAp({ review: reviewLeft.filter(function (x) { return x !== id; }), toast: 'Filed under ' + r.to, toastAt: ms }); },
        fix: function () { say('Opens the fields Fend read so you can correct them'); } }; }),
      apReviewEmpty: !reviewLeft.length,
      apPackets: [{ name: 'Mortgage application', sub: 'For Claire Bennett · 14 Alder Street', ready: '7 of 8 ready', pct: '87%' }, { name: 'Car insurance renewal', sub: 'Honda CR-V', ready: '2 of 3 ready', pct: '66%' }].map(function (x) { return Object.assign(x, { pick: function () { say('Opens the ' + x.name + ' packet'); } }); }),
      apCalPending: calPending, apAllowCal: function () { setAp({ calPending: false, toast: 'Calendar access allowed', toastAt: ms }); },
      apSettings: SET.map(function (x) { var on = !!setts[x[0]]; return { name: x[1], sub: x[2], on: on, cls: on ? 'on' : '', toggle: function () { var n = Object.assign({}, setts); n[x[0]] = !on; setAp({ setts: n }); } }; }),
      apCoach: !A.touched,
      apToast: A.toast || '', apToastCls: toastOn ? 'on' : ''
    };
    return Object.assign(apVals, {
            storyJs: st0.still ? '' : 'js', stAt: at, stStep: step,
      pc1: story.pc1, pc2: story.pc2, pc3: story.pc3, tc1: story.tc1, tc2: story.tc2, tc3: story.tc3,
      rc1: story.rc1, rc2: story.rc2, rc3: story.rc3, mc1: story.mc1, mc2: story.mc2, mc3: story.mc3,
      expCaps: p2(ed) + ' ' + M[em].toUpperCase() + ' ' + ey, expLong: ed + ' ' + M[em] + ' ' + ey, expMon: M[em], expDay: String(ed), expMrz: mrz,
      typed: q.slice(0, n),
      showA: qi === 0, showB: qi === 1, showC: qi === 2,
      resCls: on(k * 3 >= q.length + 3),
      notes: notes, days: days,
      pkt: pkt, segs: segs, readyN: readyN,
      stubCls: p >= 11 ? 'flash' : '',
      stubT: p >= 11 ? 'New pay stub filed' : 'Newest pay stub is from August',
      stubB: p >= 11 ? '30 Nov 2026 now replaces August in this packet' : 'Too old for most lenders. Fend is watching for the next one.',
      exportCls: p >= 12 ? 'pulse' : ''
    });
  }
}

mountDC(Component);
