/* ============================================================
   عيادتي — مزامنة السحابة (eyada-sync.js)
   نفس هيكل arq-sync.js:
   - بيلفّ دالة save() ويسجّل كل صف اتغيّر في طابور محلي (outbox).
   - البرنامج بيفضل شغال أوفلاين. الطابور بيتفضّى لما النت يرجع.
   - السيرفر (Supabase, schema eyada) بيحسم التعارض: الأحدث (updated_at) بيكسب،
     والخسران بيتسجل في eyada.conflicts.
   - أول مرة على جهاز جديد: لو السحابة فيها بيانات، الجهاز ياخدها. لو فاضية، يرفع اللي على الجهاز.
   ============================================================ */
(function () {
  'use strict';

  var CFG = window.__EYADA_SYNC || {};
  if (!CFG.url || !CFG.anonKey) { return; }

  var APP = { key: 'eyada.db.v1', save: null, render: null };
  var DBREF = null;

  function attach() {
    try {
      if (window.DB && typeof window.save === 'function') {
        DBREF = window.DB;
        APP.save = window.save;
        APP.render = window.render || null;
        return true;
      }
    } catch (e) {}
    var raw = null;
    try { raw = localStorage.getItem(APP.key); } catch (e) {}
    if (!raw) { return false; }
    try { DBREF = JSON.parse(raw); } catch (e) { return false; }
    return !!DBREF;
  }
  function db() { return DBREF; }
  function saveApp() {
    try {
      if (typeof APP.save === 'function') { APP.save(); }
      else { localStorage.setItem(APP.key, JSON.stringify(DBREF)); }
    } catch (e) {}
  }
  function renderApp() { try { if (typeof APP.render === 'function') { APP.render(); } } catch (e) {} }

  var K = {
    auth: 'eyada.sync.auth.v1',
    state: 'eyada.sync.state.v1',
    outbox: 'eyada.sync.outbox.v1',
    log: 'eyada.sync.log.v1'
  };

  // الجداول اللي بتتزامن. invoice_lines بتتولّد من بنود الفاتورة.
  var MAP = [
    { t: 'patients', get: function () { return db().patients || (db().patients = []); }, set: function (a) { db().patients = a; } },
    { t: 'appointments', get: function () { return db().appts || (db().appts = []); }, set: function (a) { db().appts = a; } },
    { t: 'visits', get: function () { return db().visits || (db().visits = []); }, set: function (a) { db().visits = a; } },
    { t: 'invoices', get: function () { return db().invoices || (db().invoices = []); }, set: function (a) { db().invoices = a; } },
    { t: 'services', get: function () { var s = db().settings || (db().settings = {}); return s.services || (s.services = []); }, set: function (a) { db().settings.services = a; } }
  ];
  var BY = {};
  MAP.forEach(function (m) { BY[m.t] = m; });

  var S = {
    busy: false, applying: false, timer: null, lastStamp: 0,
    snap: {}, prev: {}, status: 'idle', settingsJson: undefined, linesJson: undefined,
    snap2: {}, prev2: {}, pulled: null, pulled2: null
  };

  function rd(k, dflt) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : dflt; } catch (e) { return dflt; } }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var auth = rd(K.auth, null);
  var state = rd(K.state, {});
  var outbox = rd(K.outbox, {});
  var log = rd(K.log, []);

  function note(kind, msg) {
    log.push({ at: new Date().toISOString(), kind: kind, msg: String(msg).slice(0, 300) });
    if (log.length > 200) { log = log.slice(-120); }
    wr(K.log, log);
  }
  function saveAuth() { wr(K.auth, auth); }
  function saveState() { wr(K.state, state); }
  function saveOutbox() { wr(K.outbox, outbox); }

  /* ---------------- الرسائل على الشاشة ---------------- */
  function whenBody(fn) {
    if (document.body) { fn(); return; }
    document.addEventListener('DOMContentLoaded', function () { try { fn(); } catch (e) {} });
  }
  function banner(msg, kind) {
    whenBody(function () {
      var el = document.getElementById('eySyncBanner');
      if (!el) {
        el = document.createElement('div');
        el.id = 'eySyncBanner';
        el.style.cssText = 'position:fixed;inset-inline:0;bottom:calc(var(--navh,62px) + env(safe-area-inset-bottom) + 10px);z-index:95;display:flex;justify-content:center;pointer-events:none;padding:0 14px';
        document.body.appendChild(el);
      }
      var tone = kind === 'ok' ? '#15803d' : (kind === 'warn' ? '#a16207' : '#b91c1c');
      el.innerHTML = '<div style="background:' + tone + ';color:#fff;font:700 13px/1.5 system-ui;border-radius:14px;padding:9px 14px;box-shadow:0 8px 20px rgba(0,0,0,.2);max-width:92%;text-align:center">' + esc(msg) + '</div>';
      clearTimeout(banner._t);
      banner._t = setTimeout(function () { if (el) { el.innerHTML = ''; } }, kind === 'ok' ? 3000 : 7000);
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------- الوقت ---------------- */
  function stamp() {
    var t = Date.now();
    if (t <= S.lastStamp) { t = S.lastStamp + 1; }
    S.lastStamp = t;
    return t;
  }

  /* ---------------- المصادقة ---------------- */
  function base() { return String(CFG.url).replace(/\/+$/, ''); }
  function redirectTo() {
    var p = String(location.pathname || '/').replace(/index\.html?$/i, '');
    return location.origin + p;
  }
  function signIn() {
    state.oauthAt = Date.now(); saveState();
    location.href = base() + '/auth/v1/authorize?provider=' + encodeURIComponent(CFG.provider || 'google') +
      '&redirect_to=' + encodeURIComponent(redirectTo());
  }
  function hashParams(h) {
    var p = {};
    String(h || '').replace(/^#/, '').split('&').forEach(function (kv) {
      var i = kv.indexOf('=');
      if (i > 0) { p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); }
    });
    return p;
  }
  function jwtEmail(tk) {
    try {
      var p = String(tk || '').split('.')[1] || '';
      p = p.replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) { p += '='; }
      var j = JSON.parse(atob(p));
      return (j && j.email) ? String(j.email) : '';
    } catch (e) { return ''; }
  }
  function setSession(p) {
    if (!p || !p.access_token) { return false; }
    auth = {
      access_token: p.access_token,
      refresh_token: p.refresh_token || '',
      expires_at: Date.now() + (Number(p.expires_in || 3600) * 1000),
      email: p.email || jwtEmail(p.access_token) || (auth && auth.email) || ''
    };
    saveAuth();
    return true;
  }
  function handleAuthRedirect() {
    var h = location.hash || '', q = location.search || '';
    if (h.indexOf('error=') >= 0 || q.indexOf('error=') >= 0) {
      var e = hashParams(h.indexOf('error=') >= 0 ? h : q);
      var why = String(e.error_description || e.error || 'خطأ مش معروف');
      if (e.error_code) { why += ' [' + e.error_code + ']'; }
      try { history.replaceState(null, '', location.pathname); } catch (x) {}
      banner('فشل الدخول بجوجل: ' + why, 'err');
      return Promise.resolve(false);
    }
    if (h.indexOf('access_token=') >= 0) {
      var p = hashParams(h);
      if (setSession(p)) {
        state.oauthAt = 0; saveState();
        try { history.replaceState(null, '', location.pathname + location.search); } catch (x) {}
        banner('تم تسجيل الدخول: ' + (auth.email || '—'), 'ok');
        return Promise.resolve(true);
      }
    }
    return Promise.resolve(false);
  }
  function token() {
    if (!auth || !auth.access_token) { return Promise.resolve(null); }
    if (auth.expires_at && Date.now() < auth.expires_at - 60000) { return Promise.resolve(auth.access_token); }
    if (!auth.refresh_token) { return Promise.resolve(auth.access_token); }
    return fetch(base() + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { 'apikey': CFG.anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: auth.refresh_token })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.access_token) { throw new Error('الجلسة انتهت — سجّل الدخول تاني'); }
      auth.access_token = j.access_token;
      auth.refresh_token = j.refresh_token || auth.refresh_token;
      auth.expires_at = Date.now() + (Number(j.expires_in || 3600) * 1000);
      saveAuth();
      return auth.access_token;
    });
  }
  function rpc(fn, body) {
    return token().then(function (tk) {
      if (!tk) { throw new Error('مش مسجل دخول'); }
      return fetch(base() + '/rest/v1/rpc/' + fn, {
        method: 'POST',
        headers: { 'apikey': CFG.anonKey, 'Authorization': 'Bearer ' + tk, 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
      });
    }).then(function (r) {
      return r.text().then(function (txt) {
        var j = null;
        try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
        if (!r.ok) {
          var m = (j && (j.message || j.msg || j.error_description || j.error)) || txt || ('HTTP ' + r.status);
          var err = new Error(m); err.status = r.status; err.code = j && j.code; throw err;
        }
        return j;
      });
    });
  }

  /* ---------------- تسجيل التغييرات ---------------- */
  function rowKey(t, id) { return t + '|' + id; }

  // بنود الفاتورة كصفوف مستقلة (invoice_lines)
  function invoiceLines() {
    var out = [];
    (db().invoices || []).forEach(function (inv) {
      if (!inv || !inv.id) { return; }
      (inv.items || []).forEach(function (it, i) {
        out.push({
          id: inv.id + '#' + i,
          invoice_id: inv.id,
          name: String(it.name || ''),
          price: +it.price || 0,
          qty: +it.qty || 1,
          pos: i
        });
      });
    });
    return out;
  }

  function settingsPayload() {
    var s = db().settings || {};
    return { settings: s };
  }

  function detect() {
    var changes = [];
    MAP.forEach(function (m) {
      var rows = m.get() || [];
      var prevMap = S.snap[m.t] || {}, prevRows = S.prev[m.t] || {};
      var cur = {}, curRows = {};
      rows.forEach(function (r) {
        if (!r || !r.id) { return; }
        var j = JSON.stringify(r);
        cur[r.id] = j; curRows[r.id] = r;
        if (prevMap[r.id] !== j) { changes.push({ t: m.t, id: r.id, row: r }); }
      });
      Object.keys(prevMap).forEach(function (id) {
        if (!cur[id]) { changes.push({ t: m.t, id: id, removed: true, last: prevRows[id] }); }
      });
      S.snap[m.t] = cur; S.prev[m.t] = curRows;
    });

    // بنود الفواتير
    var lines = invoiceLines();
    var lj = JSON.stringify(lines);
    if (S.linesJson !== undefined && S.linesJson !== lj) {
      var oldMap = {};
      try { JSON.parse(S.linesJson || '[]').forEach(function (x) { oldMap[x.id] = x; }); } catch (e) {}
      lines.forEach(function (ln) {
        if (!oldMap[ln.id] || JSON.stringify(oldMap[ln.id]) !== JSON.stringify(ln)) {
          changes.push({ t: 'invoice_lines', id: ln.id, row: ln });
        }
      });
      Object.keys(oldMap).forEach(function (id) {
        if (!lines.some(function (x) { return x.id === id; })) {
          changes.push({ t: 'invoice_lines', id: id, removed: true, last: oldMap[id] });
        }
      });
    }
    S.linesJson = lj;

    var sp = JSON.stringify(settingsPayload());
    if (S.settingsJson !== undefined && S.settingsJson !== sp && state.clinic) {
      changes.push({ t: 'settings', id: state.clinic.id, row: settingsPayload() });
    }
    S.settingsJson = sp;
    return changes;
  }

  function collect() {
    if (S.applying || !state.clinic) { return; }
    var ch = detect();
    if (!ch.length) { return; }
    ch.forEach(function (c) {
      if (c.t === 'settings') {
        outbox['settings|' + c.id] = { t: 'settings', id: c.id, u: stamp(), d: false, data: c.row };
        return;
      }
      if (c.removed) {
        outbox[rowKey(c.t, c.id)] = { t: c.t, id: c.id, u: stamp(), d: true, data: c.last || {} };
      } else {
        c.row.updatedAt = stamp();
        outbox[rowKey(c.t, c.id)] = { t: c.t, id: c.id, u: c.row.updatedAt, d: false, data: c.row };
        if (S.snap[c.t]) { S.snap[c.t][c.id] = JSON.stringify(c.row); }
      }
    });
    saveOutbox();
    schedule(1500);
  }

  function pendingCount() { return Object.keys(outbox).length; }

  /* ---------------- دفع وسحب ---------------- */
  function pushOnce() {
    var keys = Object.keys(outbox);
    if (!keys.length) { return Promise.resolve(0); }
    var batch = keys.slice(0, 200).map(function (k) { return outbox[k]; });
    return rpc('eyada_push', { p_clinic: state.clinic.id, p_device: deviceId(), p_changes: batch })
      .then(function (res) {
        var sent = {};
        batch.forEach(function (c) { sent[rowKey(c.t, c.id)] = true; });
        Object.keys(sent).forEach(function (k) { delete outbox[k]; });
        saveOutbox();
        var cf = (res && res.conflicts) || [];
        cf.forEach(function (c) { note('conflict', 'تعارض في ' + c.t + ' — السيرفر أحدث'); });
        if (cf.length) { banner('في ' + cf.length + ' تعديل اتعارض — السيرفر كان أحدث', 'warn'); }
        return batch.length;
      });
  }

  function applyRows(t, rows) {
    var m = BY[t];
    if (!m) { return 0; }
    var arr = m.get();
    if (!Array.isArray(arr)) { arr = []; m.set(arr); }
    var byId = {};
    for (var i = 0; i < arr.length; i++) { if (arr[i] && arr[i].id) { byId[arr[i].id] = i; } }
    var n = 0;
    (rows || []).forEach(function (r) {
      if (!r || !r.id) { return; }
      var local = (byId[r.id] != null) ? arr[byId[r.id]] : null;
      var su = Number(r.updated_at || 0), lu = Number((local && (local.updatedAt || local.updated_at)) || 0);
      if (local && lu >= su) { return; }
      var clean = {};
      Object.keys(r).forEach(function (k) {
        if (k === 'clinic_id' || k === 'updated_at' || k === 'deleted' || k === 'rev') { return; }
        clean[k] = r[k];
      });
      clean.updatedAt = su;
      if (r.deleted) {
        if (byId[r.id] != null) { arr.splice(byId[r.id], 1); reindex(byId, arr); n++; }
        return;
      }
      if (byId[r.id] != null) { arr[byId[r.id]] = clean; }
      else { arr.push(clean); byId[r.id] = arr.length - 1; }
      n++;
    });
    return n;
  }
  function reindex(byId, arr) {
    Object.keys(byId).forEach(function (k) { delete byId[k]; });
    for (var i = 0; i < arr.length; i++) { if (arr[i] && arr[i].id) { byId[arr[i].id] = i; } }
  }

  function applyLines(rows) {
    if (!rows || !rows.length) { return 0; }
    var byInv = {};
    (db().invoices || []).forEach(function (inv) { if (inv && inv.id) { byInv[inv.id] = inv; } });
    var touched = {};
    rows.forEach(function (r) {
      var inv = byInv[r.invoice_id];
      if (!inv) { return; }
      inv.items = inv.items || [];
      if (r.deleted) { touched[r.invoice_id] = true; return; }
      var pos = Number(r.pos || 0);
      inv.items[pos] = { name: r.name, price: +r.price || 0, qty: +r.qty || 1 };
      touched[r.invoice_id] = true;
    });
    Object.keys(touched).forEach(function (id) {
      var inv = byInv[id];
      if (!inv || !inv.items) { return; }
      inv.items = inv.items.filter(function (x) { return !!x; });
    });
    return Object.keys(touched).length;
  }

  function applySettings(rows) {
    var r = (rows || [])[0];
    if (!r) { return 0; }
    var su = Number(r.updated_at || 0);
    var local = Number((state.settingsAt || 0));
    if (local >= su) { return 0; }
    S.applying = true;
    try {
      var d = r.data || {};
      var keep = db().settings || {};
      // السحابة بتحسم الإعدادات، بس منمسحش ترخيص الجهاز
      db().settings = Object.assign({}, keep, d);
      state.settingsAt = su;
      saveState();
    } catch (e) {}
    S.applying = false;
    return 1;
  }

  function pullOnce(full) {
    var cursor = full ? 0 : Number(state.cursor || 0);
    return rpc('eyada_pull', { p_clinic: state.clinic.id, p_cursor: cursor }).then(function (res) {
      if (!res) { return 0; }
      S.applying = true;
      var n = 0;
      /* في السحب الكامل بنحفظ اللي السحابة رجعته، عشان نعرف اللي على الجهاز ومش عليها */
      if (full) {
        S.pulled = {};
        ['patients', 'appointments', 'visits', 'invoices', 'services', 'invoice_lines'].forEach(function (t) {
          var m = {};
          (res[t] || []).forEach(function (r) { if (r && r.id) { m[r.id] = 1; } });
          S.pulled[t] = m;
        });
      } else {
        S.pulled = null;
      }
      ['patients', 'appointments', 'visits', 'invoices', 'services'].forEach(function (t) {
        n += applyRows(t, res[t]);
      });
      n += applyLines(res.invoice_lines || []);
      n += applySettings(res.settings || []);
      S.applying = false;
      if (n) {
        // بعد السحب لازم نعيد ضبط اللقطة قبل الحفظ، عشان مندفعش نفس اللي جبنا
        S.snap = {}; S.prev = {}; S.linesJson = undefined;
        detect();
        saveApp(); renderApp();
      }
      state.cursor = Number(res.server_at || state.cursor || 0);  // rev من السيرفر مش ساعة الجهاز
      state.lastSync = new Date().toISOString();
      state.lastError = '';
      saveState();
      return n;
    });
  }

  /* ---------------- أول مرة على جهاز ---------------- */
  function enqueueAll() {
    MAP.forEach(function (m) {
      (m.get() || []).forEach(function (r) {
        if (!r || !r.id) { return; }
        r.updatedAt = stamp();
        outbox[rowKey(m.t, r.id)] = { t: m.t, id: r.id, u: r.updatedAt, d: false, data: r };
      });
    });
    invoiceLines().forEach(function (ln) {
      outbox[rowKey('invoice_lines', ln.id)] = { t: 'invoice_lines', id: ln.id, u: stamp(), d: false, data: ln };
    });
    saveOutbox();
    saveApp();
  }

  /* الصفوف اللي على الجهاز ومش على السحابة: بترفع، عشان أول مزامنة متسيبش بيانات الجهاز محبوسة */
  function enqueueLocalOnly() {
    if (!S.pulled) { return 0; }
    var n = 0;
    MAP.forEach(function (m) {
      var have = S.pulled[m.t] || {};
      (m.get() || []).forEach(function (r) {
        if (!r || !r.id || have[r.id]) { return; }
        r.updatedAt = stamp();
        outbox[rowKey(m.t, r.id)] = { t: m.t, id: r.id, u: r.updatedAt, d: false, data: r };
        if (S.snap[m.t]) { S.snap[m.t][r.id] = JSON.stringify(r); }
        n++;
      });
    });
    var haveLines = S.pulled['invoice_lines'] || {};
    invoiceLines().forEach(function (ln) {
      if (haveLines[ln.id]) { return; }
      outbox[rowKey('invoice_lines', ln.id)] = { t: 'invoice_lines', id: ln.id, u: stamp(), d: false, data: ln };
      n++;
    });
    if (n) { saveOutbox(); saveApp(); }
    return n;
  }

  function cloudHasData() {
    return rpc('eyada_pull', { p_clinic: state.clinic.id, p_cursor: 0 }).then(function (res) {
      var any = false;
      ['patients', 'appointments', 'visits', 'invoices', 'services'].forEach(function (t) {
        if ((res[t] || []).length) { any = true; }
      });
      return any;
    });
  }

  function firstSync() {
    return cloudHasData().then(function (has) {
      if (has) {
        return pullOnce(true).then(function () {
          /* السحابة فيها بيانات: بنسحب الأول، وبعدين بنرفع اللي على الجهاز ومش عليها */
          var up = enqueueLocalOnly();
          state.firstDone = true; saveState();
          if (!up) { return 'pulled'; }
          return pushOnce().then(function () { return pullOnce(false); }).then(function () { return 'pulled+' + up; });
        });
      }
      enqueueAll();
      return pushOnce().then(function () { return pullOnce(true); }).then(function () {
        state.firstDone = true; saveState(); return 'pushed';
      });
    });
  }

  /* ---------------- الدورة الكاملة ---------------- */
  /* ---------- مزامنة الجداول الزيادة (push2/pull2) ----------
     بتشتغل بس لو الدوال موجودة على السيرفر، وإلا البرنامج بيفضل على المسار القديم */
  var MAP2 = [
    { t: 'expenses',  get: function () { return db().expenses  || (db().expenses = []); },  set: function (a) { db().expenses = a; } },
    { t: 'drawer',    get: function () { return db().drawer    || (db().drawer = []); },    set: function (a) { db().drawer = a; } },
    { t: 'closes',    get: function () { return db().closes    || (db().closes = []); },    set: function (a) { db().closes = a; } },
    { t: 'doctors',   get: function () { return db().doctors   || (db().doctors = []); },   set: function (a) { db().doctors = a; } },
    { t: 'payouts',   get: function () { return db().payouts   || (db().payouts = []); },   set: function (a) { db().payouts = a; } },
    { t: 'branches',  get: function () { return db().branches  || (db().branches = []); },  set: function (a) { db().branches = a; } },
    { t: 'items',     get: function () { return db().items     || (db().items = []); },     set: function (a) { db().items = a; } },
    { t: 'moves',     get: function () { return db().moves     || (db().moves = []); },     set: function (a) { db().moves = a; } },
    { t: 'suppliers', get: function () { return db().suppliers || (db().suppliers = []); }, set: function (a) { db().suppliers = a; } },
    { t: 'insurers',  get: function () { return db().insurers  || (db().insurers = []); },  set: function (a) { db().insurers = a; } }
  ];
  var BY2 = {};
  MAP2.forEach(function (m) { BY2[m.t] = m; });

  var K2 = { outbox: 'eyada.sync.outbox2.v1' };
  var outbox2 = rd(K2.outbox, {});
  function saveOutbox2() { wr(K2.outbox, outbox2); }
  function pending2() { return Object.keys(outbox2).length; }
  function rows2On() { return state.rows2 === true; }

  /* فحص وجود الدوال على السيرفر — مرة واحدة، وبيتحفظ */
  function probe2() {
    if (!state.clinic || !state.clinic.id) { return Promise.resolve(false); }
    if (state.rows2 === true || state.rows2 === false) { return Promise.resolve(state.rows2); }
    return rpc('eyada_push2', { p_clinic: state.clinic.id, p_device: deviceId(), p_changes: [] })
      .then(function () { state.rows2 = true; saveState(); return true; })
      .catch(function () { state.rows2 = false; saveState(); return false; });
  }

  function detect2() {
    var changes = [];
    MAP2.forEach(function (m) {
      var rows = m.get() || [];
      var prevMap = S.snap2[m.t] || {}, prevRows = S.prev2[m.t] || {};
      var cur = {}, curRows = {};
      rows.forEach(function (r) {
        if (!r || !r.id) { return; }
        var j = JSON.stringify(r);
        cur[r.id] = j; curRows[r.id] = r;
        if (prevMap[r.id] !== j) { changes.push({ t: m.t, id: r.id, row: r }); }
      });
      Object.keys(prevMap).forEach(function (id) {
        if (!cur[id]) { changes.push({ t: m.t, id: id, removed: true, last: prevRows[id] }); }
      });
      S.snap2[m.t] = cur; S.prev2[m.t] = curRows;
    });
    return changes;
  }

  function collect2() {
    if (S.applying || !state.clinic || !rows2On()) { return; }
    var ch = detect2();
    if (!ch.length) { return; }
    ch.forEach(function (c) {
      if (c.removed) {
        outbox2[rowKey(c.t, c.id)] = { t: c.t, id: c.id, u: stamp(), d: true, data: c.last || {} };
      } else {
        c.row.updatedAt = stamp();
        outbox2[rowKey(c.t, c.id)] = { t: c.t, id: c.id, u: c.row.updatedAt, d: false, data: c.row };
        if (S.snap2[c.t]) { S.snap2[c.t][c.id] = JSON.stringify(c.row); }
      }
    });
    saveOutbox2();
    schedule(1500);
  }

  function off2() {
    state.rows2 = false; saveState();
    note('sync2', 'مسارات المزامنة الجديدة مش متاحة — رجعنا للمسار القديم');
  }
  function gone2(e) {
    var st = e && e.status;
    return st === 404 || st === 401 || st === 403 || (e && e.code === 'PGRST202');
  }
  function push2Once() {
    var keys = Object.keys(outbox2);
    if (!keys.length || !state.clinic) { return Promise.resolve(0); }
    var batch = keys.slice(0, 200).map(function (k) { return outbox2[k]; });
    return rpc('eyada_push2', { p_clinic: state.clinic.id, p_device: deviceId(), p_changes: batch })
      .then(function () {
        batch.forEach(function (c) { delete outbox2[rowKey(c.t, c.id)]; });
        saveOutbox2();
        return batch.length;
      })
      .catch(function (e) {
        if (gone2(e)) { off2(); return 0; }
        throw e;
      });
  }
  /* بيفضّي الطابور كله (دفعات ٢٠٠) */
  function push2All(n) {
    n = n || 0;
    if (!rows2On() || !pending2() || n > 8) { return Promise.resolve(n); }
    return push2Once().then(function (k) {
      if (!k) { return n; }
      return push2All(n + k);
    });
  }

  function applyRows2(t, rows) {
    var m = BY2[t];
    if (!m) { return 0; }
    var arr = m.get();
    if (!Array.isArray(arr)) { arr = []; m.set(arr); }
    var byId = {};
    for (var i = 0; i < arr.length; i++) { if (arr[i] && arr[i].id) { byId[arr[i].id] = i; } }
    var n = 0;
    (rows || []).forEach(function (r) {
      if (!r || !r.id) { return; }
      var local = (byId[r.id] != null) ? arr[byId[r.id]] : null;
      var su = Number(r.updated_at || 0), lu = Number((local && (local.updatedAt || local.updated_at)) || 0);
      if (local && lu >= su) { return; }
      var clean = {};
      Object.keys(r).forEach(function (k) {
        if (k === 'clinic_id' || k === 'updated_at' || k === 'deleted' || k === 'rev') { return; }
        clean[k] = r[k];
      });
      clean.updatedAt = su;
      if (r.deleted) {
        if (byId[r.id] != null) { arr.splice(byId[r.id], 1); reindex(byId, arr); n++; }
        return;
      }
      if (byId[r.id] != null) { arr[byId[r.id]] = clean; }
      else { arr.push(clean); byId[r.id] = arr.length - 1; }
      n++;
    });
    return n;
  }

  function pull2Once(full) {
    var cursor = full ? 0 : Number(state.cursor2 || 0);
    return rpc('eyada_pull2', { p_clinic: state.clinic.id, p_cursor: cursor }).catch(function (e) {
      if (gone2(e)) { off2(); return null; }
      throw e;
    }).then(function (res) {
      if (!res) { return 0; }
      S.applying = true;
      if (full) {
        S.pulled2 = {};
        MAP2.forEach(function (m) {
          var ids = {};
          (res[m.t] || []).forEach(function (r) { if (r && r.id) { ids[r.id] = 1; } });
          S.pulled2[m.t] = ids;
        });
      } else {
        S.pulled2 = null;
      }
      var n = 0;
      MAP2.forEach(function (m) { n += applyRows2(m.t, res[m.t]); });
      if (n) {
        S.snap2 = {}; S.prev2 = {};
        detect2();
        saveApp(); renderApp();
      }
      S.applying = false;
      state.cursor2 = Number(res.server_at || state.cursor2 || 0);
      saveState();
      return n;
    });
  }

  function enqueueAll2() {
    MAP2.forEach(function (m) {
      (m.get() || []).forEach(function (r) {
        if (!r || !r.id) { return; }
        r.updatedAt = stamp();
        outbox2[rowKey(m.t, r.id)] = { t: m.t, id: r.id, u: r.updatedAt, d: false, data: r };
      });
    });
    saveOutbox2();
    saveApp();
  }

  function enqueueLocalOnly2() {
    if (!S.pulled2) { return 0; }
    var n = 0;
    MAP2.forEach(function (m) {
      var have = S.pulled2[m.t] || {};
      (m.get() || []).forEach(function (r) {
        if (!r || !r.id || have[r.id]) { return; }
        r.updatedAt = stamp();
        outbox2[rowKey(m.t, r.id)] = { t: m.t, id: r.id, u: r.updatedAt, d: false, data: r };
        if (S.snap2[m.t]) { S.snap2[m.t][r.id] = JSON.stringify(r); }
        n++;
      });
    });
    if (n) { saveOutbox2(); saveApp(); }
    return n;
  }

  function sync2() {
    return push2All()
      .then(function () { return pull2Once(false); })
      .then(function () { return push2All(); });
  }

  function firstSync2() {
    if (!rows2On() || !state.clinic) { return Promise.resolve('off'); }
    return pull2Once(true).then(function (pulled) {
      var up = 0;
      if (pulled > 0) { up = enqueueLocalOnly2(); }
      else { enqueueAll2(); up = pending2(); }
      state.firstDone2 = true; saveState();
      if (!up) { return 'pulled'; }
      return push2Once().then(function () { return pull2Once(false); }).then(function () { return 'ok+' + up; });
    });
  }

  function syncAll() {
    if (S.busy) { return Promise.resolve(); }
    if (!auth || !auth.access_token) { return Promise.resolve(); }
    S.busy = true;
    var out = 0;
    return pushOnce()
      .then(function (n) { out = n; return pullOnce(false); })
      .then(function () { return pushOnce(); })
      .then(function () { return rows2On() ? sync2() : 0; })
      .then(function () {
        S.busy = false;
        setStatus((pendingCount() || pending2()) ? 'pending' : 'ok');
        return out;
      })
      .catch(function (e) {
        S.busy = false;
        state.lastError = e && e.message || String(e);
        saveState();
        setStatus('error');
        banner('المزامنة وقفت: ' + state.lastError, 'err');
        throw e;
      });
  }

  function schedule(ms) {
    clearTimeout(S.timer);
    S.timer = setTimeout(function () { syncAll().catch(function () {}); }, ms);
  }

  /* ---------------- الحالة ---------------- */
  function setStatus(s) { S.status = s; paintChip(); }
  function paintChip() {
    whenBody(function () {
      var el = document.getElementById('eySyncChip');
      if (!el) {
        el = document.createElement('button');
        el.id = 'eySyncChip';
        el.style.cssText = 'position:fixed;inset-inline-start:10px;top:calc(env(safe-area-inset-top) + 66px);z-index:80;border:0;border-radius:999px;font:700 11px system-ui;padding:6px 11px;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.15)';
        el.onclick = function () { syncAll().catch(function () {}); };
        document.body.appendChild(el);
      }
      var map = {
        ok: ['متزامن', '#e7f6ee', '#15803d'],
        pending: ['بيتزامن…', '#fbf0d8', '#a16207'],
        error: ['مش متزامن', '#fdeaea', '#b91c1c'],
        idle: ['سحابة', '#e1eef0', '#155e6b']
      };
      var m = map[S.status] || map.idle;
      el.textContent = m[0];
      el.style.background = m[1];
      el.style.color = m[2];
      el.style.display = (auth && auth.access_token) ? 'block' : 'none';
    });
  }

  function deviceId() {
    if (!state.device) {
      state.device = 'd-' + Math.random().toString(36).slice(2, 10);
      saveState();
    }
    return state.device;
  }

  /* ---------------- التهيئة ---------------- */
  function hookSave() {
    if (typeof APP.save !== 'function') { return; }
    if (APP.save.__eyWrapped) { return; }
    var orig = APP.save;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      try { collect(); } catch (e) {}
      try { collect2(); } catch (e) {}
      return r;
    };
    wrapped.__eyWrapped = true;
    window.save = wrapped;
    APP.save = wrapped;
  }

  function normClinic(c) {
    if (!c) { return null; }
    return { id: c.clinic_id || c.id, name: c.name, role: c.role };
  }
  function ensureClinic() {
    if (state.clinic && state.clinic.id) { return Promise.resolve(state.clinic); }
    return rpc('eyada_my_clinics', {}).then(function (list) {
      if (list && list.length) {
        state.clinic = normClinic(list[0]);
        saveState();
        return state.clinic;
      }
      var name = (db().settings && db().settings.clinic) || 'عيادتي';
      return rpc('eyada_create_clinic', { p_name: name }).then(function (c) {
        state.clinic = normClinic(c); saveState(); return state.clinic;
      });
    });
  }

  function boot() {
    if (!attach()) { setTimeout(boot, 1200); return; }
    handleAuthRedirect().then(function (got) {
      paintChip();
      if (!auth || !auth.access_token) { setStatus('idle'); return; }
      ensureClinic().then(function () {
        return probe2().then(function () {
          if (!state.firstDone) { return firstSync(); }
          return syncAll();
        });
      }).then(function () {
        if (!rows2On()) { return null; }
        if (!state.firstDone2) { return firstSync2(); }
        return null;
      }).then(function () { setStatus((pendingCount() || pending2()) ? 'pending' : 'ok'); })
        .catch(function (e) { banner('المزامنة: ' + (e && e.message || e), 'err'); });
    });

    hookSave();
    setTimeout(logOpen, 1500);
    // التفريغ عند رجوع النت، وكل ٤٥ ثانية، وعند رجوع التبويب
    window.addEventListener('online', function () { schedule(500); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { schedule(500); } });
    setInterval(function () { if (navigator.onLine !== false && pendingCount()) { syncAll().catch(function () {}); } }, 45000);
    // أول لقطة
    setTimeout(function () { try { detect(); } catch (e) {} }, 800);
  }

  function signOut() {
    auth = null; saveAuth();
    state.cursor = 0; state.firstDone = false;
    saveState();
    paintChip();
    banner('خرجت من السحابة — البيانات على الجهاز زي ما هي', 'ok');
  }

  function joinClinic(code) {
    return rpc('eyada_join_clinic', { p_code: String(code || '').trim() }).then(function (c) {
      state.clinic = normClinic(c);
      state.cursor = 0; state.firstDone = false;
      saveState();
      return pullOnce(true).then(function () {
        state.firstDone = true; saveState();
        if (!rows2On()) { renderApp(); return state.clinic; }
        /* الانضمام بيسحب بس — مبنرفعش بيانات الجهاز لعيادة حد تاني */
        return pull2Once(true).then(function () {
          state.firstDone2 = true; saveState(); renderApp();
          return state.clinic;
        });
      });
    });
  }

  function makeInvite(role) {
    if (!state.clinic || !state.clinic.id) { return Promise.reject(new Error('مفيش عيادة')); }
    return rpc('eyada_make_invite', { p_clinic: state.clinic.id, p_role: role || 'doctor' });
  }

  // تسجيل فتح البرنامج — مرة كل فتح، من غير ما يعطّل حاجة
  function logOpen() {
    try {
      var tk = (auth && auth.access_token) ? auth.access_token : CFG.anonKey;
      var body = {
        p_device_id: deviceId(),
        p_clinic_id: (state.clinic && state.clinic.id) ? state.clinic.id : null,
        p_ua: String(navigator.userAgent || '').slice(0, 180)
      };
      fetch(base() + '/rest/v1/rpc/eyada_log_open', {
        method: 'POST',
        headers: { 'apikey': CFG.anonKey, 'Authorization': 'Bearer ' + tk, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).catch(function () {});
    } catch (e) {}
  }

  function jwtSub(tk) {
    try {
      var p = String(tk || '').split('.')[1] || '';
      p = p.replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) { p += '='; }
      var j = JSON.parse(atob(p));
      return (j && j.sub) ? String(j.sub) : null;
    } catch (e) { return null; }
  }

  window.__EYADA_SYNC_API = {
    signIn: signIn, signOut: signOut, sync: syncAll, join: joinClinic, invite: makeInvite,
    state: function () { return state; }, pending: pendingCount,
    log: function () { return log; }, status: function () { return S.status; },
    email: function () { return (auth && auth.email) || ''; },
    enqueueLocalOnly: enqueueLocalOnly,
    rows2: rows2On, pending2: pending2, sync2: sync2,
    signedIn: function () { return !!(auth && auth.access_token); }
  };

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
