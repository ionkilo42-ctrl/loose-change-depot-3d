/* Loose Change Depot app layer: bay panel, photo editor (crop / rotate / straighten / 4-corner perspective), 3D preview,
   publish, history, menu and shared tools. ONE frontend for both backends:
     - shared server (server/server.js, Vercel): open access, server storage, live sync, history and shared editing;
     - local dev (python3 dev_server.py sets window.LCD_LOCAL): photos are saved in this browser (IndexedDB), no accounts.
   Never renders user data with innerHTML (static icon SVG only). */
(function () {
  'use strict';
  var LOCAL = !!window.LCD_LOCAL;
  window.LCD_SHARED = !LOCAL;
  if (!LOCAL) window.LCD_MANIFEST_URL = '/api/manifest.json';
  var resolveApp; window.LCD_APP_READY = LOCAL ? Promise.resolve() : new Promise(function (r) { resolveApp = r; });
  var S = { me: null, csrf: null, cursor: 0, revs: {}, current: {}, selected: null, previewing: null, es: null, poll: null, installEvt: null, updateReady: false };
  var copyTargetMode = null, copyTargetBar = null, copyTargetLabel = null, copyTargetCancel = null, copyTargetTimer = 0, copyTargetPointer = null, copyRequestSeq = 0;
  var appUpdatePending = false;
  var photoFlow = null, quickUploadRoot = null;
  var photoInboxBoard = null, photoInboxUi = null, photoInboxItems = [], photoInboxBatchEntries = [], photoInboxQueueRunning = false, photoInboxPaused = false, photoInboxPoll = null, photoInboxVisible = 60, photoInboxSort = 'newest', photoInboxAssignId = null, photoInboxPickingBanner = null;
  var localPhotoInboxBoard = null, localPhotoInboxUi = null, localPhotoInboxItems = [], localPhotoInboxNextId = 1;
  var bulkState = { items: [], nextId: 1, selectedFileId: null, groupKey: '', walkReverse: false, walkOriginGroup: '', layer: 'selling', search: '', note: '', running: false, cancelAfterGroup: false, cooldownUntil: 0, runTotal: 0, runDone: 0, assignmentId: null, assignmentRevision: null, preserveAssignmentContext: false };
  var bulkBoard = null, bulkUi = null, bulkTargetMap = {}, bulkPreviewUrls = [], bulkPaintToken = 0, walkModal = null, walkSession = null, bulkDraftDB = null, bulkDraftOpen = null, bulkDraftLoadedFor = null, bulkAssignmentPatchQueue = Promise.resolve();
  addEventListener('beforeunload', function (e) { if (localPhotoInboxItems.some(function (item) { return !!item.file && item.status !== 'stored'; }) || bulkState.running || photoInboxQueueRunning || photoInboxBatchEntries.some(function (x) { return x.status === 'queued' || x.status === 'uploading'; }) || bulkState.items.some(function (x) { return x.file && x.status !== 'published'; })) { e.preventDefault(); e.returnValue = ''; } });

  // ---------- helpers ----------
  function el(tag, attrs) {
    var e = document.createElement(tag), kids = Array.prototype.slice.call(arguments, 2);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    });
    (function add(list) { list.forEach(function (c) { if (c == null || c === false) return; if (Array.isArray(c)) add(c); else e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }); })(kids); // arrays are flattened (bay11 tab row passed one and crashed the editor)
    return e;
  }
  var ICONS = {
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3.5"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
    rotl: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', rotr: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>', go: '<path d="m3 11 19-9-9 19-2-8-8-2z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>', check: '<path d="M20 6 9 17l-5-5"/>',
    refresh: '<path d="M20 7v5h-5"/><path d="M20 12a8 8 0 1 1-2.3-5.7L20 9"/>',
    corners: '<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"/>', sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>', install: '<path d="M12 3v12M7 10l5 5 5-5"/><rect x="3" y="17" width="18" height="4" rx="1"/>',
    back: '<path d="m15 18-6-6 6-6"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>', trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  };
  function icon(name, cls) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'lcdI' + (cls ? ' ' + cls : '')); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ICONS[name] || ''; return s;
  }
  function btn(label, iconName, onclick, cls, attrs) {
    return el('button', Object.assign({ type: 'button', class: 'lcdBtn' + (cls ? ' ' + cls : ''), onclick: onclick }, attrs || {}), iconName ? icon(iconName) : null, label ? el('span', { text: label }) : null);
  }
  function api(path, opts) {
    opts = opts || {};
    var headers = Object.assign({ 'X-LCD-CSRF': S.csrf || 'anon' }, opts.headers || {}), body = opts.body;
    if (opts.json !== undefined) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(opts.json); }
    return lcdFetch(path, { method: opts.method || 'GET', headers: headers, body: body, credentials: 'same-origin', cache: 'no-store' }, opts.timeout || (body instanceof Blob || (typeof FormData !== 'undefined' && body instanceof FormData) ? 120000 : 20000));
  }

  // Classified request: network failure, timeout, permission, rate limit, server/DB, maintenance, or non-JSON proxy response.
  function lcdFetch(path, opts, ms) {
    var ctl = window.AbortController ? new AbortController() : null, timer = ctl ? setTimeout(function () { ctl.abort(); }, ms || 20000) : null;
    if (ctl) opts.signal = ctl.signal;
    return fetch(path, opts).then(function (r) {
      clearTimeout(timer);
      var ct = r.headers.get('content-type') || '';
      if (ct.indexOf('application/json') < 0) { var e0 = new Error(r.ok ? 'Unexpected response from the server (not JSON).' : 'The server returned an unexpected page (HTTP ' + r.status + ').'); e0.status = r.status; e0.kind = 'proxy'; throw e0; }
      return r.json().then(function (d) {
        if (r.ok) return d;
        var e = new Error(d.error || ('Request failed (HTTP ' + r.status + ')')); e.status = r.status; e.data = d; e.code = d.code;
        e.kind = r.status === 401 ? 'auth' : r.status === 403 ? 'forbidden' : r.status === 429 ? 'rate' : r.status === 503 ? 'maintenance' : r.status >= 500 ? 'server' : 'client';
        if (e.kind === 'rate') { var ra = +(r.headers.get('retry-after') || 0) || Math.ceil((d.retryAfter || 0) / 1000); if (ra) e.message += ' (wait about ' + (ra > 90 ? Math.ceil(ra / 60) + ' min' : ra + ' s') + ')'; }
        if (e.kind === 'server') e.message = 'Server problem \u2014 please try again.' + (d.ref ? ' Ref ' + d.ref : '');
        if (e.kind === 'maintenance') e.message = 'The store is under maintenance. Try again shortly.';
        throw e;
      });
    }, function (err) {
      clearTimeout(timer); var e = new Error(err && err.name === 'AbortError' ? 'The server took too long to answer. Check your connection and retry.' : (navigator.onLine === false ? 'You\u2019re offline. Connect to the internet and retry.' : 'Cannot reach the store server. Check your connection and retry.'));
      e.kind = err && err.name === 'AbortError' ? 'timeout' : 'network'; e.status = 0; throw e;
    });
  }
  function errDetail(e) { return 'Details: ' + (e.kind || 'error') + (e.status ? ' \u00b7 HTTP ' + e.status : '') + (e.code ? ' \u00b7 ' + e.code : '') + (e.data && e.data.ref ? ' \u00b7 ref ' + e.data.ref : ''); }
  function toast(msg, kind, ms) {
    var t = document.getElementById('lcdToast'); if (!t) { t = el('div', { id: 'lcdToast', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(t); }
    t.textContent = ''; t.className = 'on ' + (kind || '');
    t.appendChild(icon(kind === 'err' ? 'alert' : kind === 'ok' ? 'check' : 'upload')); t.appendChild(el('span', { text: msg }));
    clearTimeout(t._h); t._h = setTimeout(function () { t.className = kind || ''; }, ms || 3400);
  }
  function ago(t) { var s = Math.round((Date.now() - t) / 1000); if (s < 60) return 'just now'; if (s < 3600) return Math.round(s / 60) + ' min ago'; if (s < 86400) return Math.round(s / 3600) + ' h ago'; return new Date(t).toLocaleDateString(); }
  function when(t) { return new Date(t).toLocaleString(); }
  var touchOverride = /[?&]touch=1(?:&|$)/.test(location.search) ? true : /[?&]touch=0(?:&|$)/.test(location.search) ? false : null;
  var isTouch = touchOverride === null ? matchMedia('(pointer: coarse)').matches : touchOverride;
  // Visible height (Safari bars / keyboard excluded) for sheets that must fit: --lcd-vvh.
  (function () { var vv = window.visualViewport; var set = function () { document.documentElement.style.setProperty('--lcd-vvh', Math.round(vv ? vv.height : innerHeight) + 'px'); }; set(); (vv || window).addEventListener('resize', set); addEventListener('orientationchange', function () { setTimeout(set, 300); }); })();
  function BI() { return window.BAY_IMAGERY; }
  function exitLock() { if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock(); }
  // Shared "a modal is open" state. Blocking panels register here so input and simulation pause behind them.
  // 'preview' only blocks input: the 3D view keeps rendering so the photo being previewed is actually drawn on its bay (it used to freeze the
  // last frame from before the editor, so the preview showed a stale view, never the new photo).
  var LIVE_MODALS = { preview: 1 };
  function blockingModal() { for (var k in MODALS) if (!LIVE_MODALS[k]) return true; return false; }
  window.LCD_MODAL = {
    any: function () { for (var k in MODALS) return true; return false; },
    set: function (id, on) {
      on = !!on; if (!!MODALS[id] === on) return;
      var wasBlocking = blockingModal();
      if (on) MODALS[id] = 1; else delete MODALS[id];
      var isBlocking = blockingModal();
      document.body.classList.toggle('lcdModalOpen', window.LCD_MODAL.any());
      if (on) exitLock();
      releaseInput();
      if (!wasBlocking && isBlocking && window.LCD_GAME_SUSPEND) window.LCD_GAME_SUSPEND(true);
      else if (wasBlocking && !isBlocking && window.LCD_GAME_SUSPEND) window.LCD_GAME_SUSPEND(false);
    }
  };
  var MODALS = {};
  function isOwner() { return !!(S.me && (S.me.role === 'owner' || S.me.role === 'public')); }
  var advanced = function () { return (LOCAL || isOwner()) && localStorage.getItem('lcdAdvancedIds') === '1'; };

  // Keys typed into our panels must never drive the 3D walk; while the editor is open no game key does anything.
  addEventListener('keydown', function (e) {
    if (walkModal && e.key === 'Escape') { e.preventDefault(); walkRequestClose(); e.stopImmediatePropagation(); return; }
    if (bulkBoard && bulkBoard.style.display !== 'none' && e.key === 'Escape') { e.preventDefault(); closeBulkBoard(); e.stopImmediatePropagation(); return; }
    if (photoInboxBoard && e.key === 'Escape') { e.preventDefault(); closePhotoInbox(); e.stopImmediatePropagation(); return; }
    if (photoInboxPickingBanner && e.key === 'Escape') { e.preventDefault(); cancelPhotoInboxAssignment(); e.stopImmediatePropagation(); return; }
    if (copyTargetMode && !window.LCD_MODAL.any() && e.key === 'Escape') { e.preventDefault(); cancelCopyTargetMode(true); e.stopImmediatePropagation(); return; }
    if (copyTargetMode && !window.LCD_MODAL.any() && e.key.toLowerCase() === 'e' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var active = e.target || document.activeElement, activeTag = active && active.tagName || '';
      if (!(active && (active.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(activeTag)))) { e.preventDefault(); e.stopImmediatePropagation(); pickCopyTarget(null, null); return; }
    }
    var t = e.target, inUi = t && t.closest && t.closest('.lcdUi');
    if (photoFlow && e.key === 'Escape') { e.preventDefault(); if (photoFlow.busy) toast('The photo is being published. Please wait for it to finish.', '', 3000); else leavePhotoFlow(); e.stopImmediatePropagation(); return; }
    if (panel && e.key === 'Tab') { keepPanelFocus(e); e.stopImmediatePropagation(); return; }
    if (e.key === 'Escape') { if (ed && edRoot) { closeEditor(); e.stopImmediatePropagation(); return; } if (pv && pv.cancelPreview) { e.preventDefault(); pv.cancelPreview(); e.stopImmediatePropagation(); return; } if (panel) { e.preventDefault(); closePanel(true); e.stopImmediatePropagation(); return; } if (card && !pv) { closeCard(); e.stopImmediatePropagation(); return; } }
    if (photoFlow || inUi || edRoot) e.stopImmediatePropagation();
  }, true);

  // ---------- open access (shared mode) ----------
  function enterOpenAccess(notify) {
    S.me = { id: '00000000-0000-4000-8000-000000000000', username: 'visitor', displayName: 'Depot visitor', role: 'public', status: 'open' }; S.csrf = 'anon';
    if (S.es) S.es.close(); S.es = null; clearInterval(S.poll); S.poll = null;
    S.live = 'poll'; S.pollMs = 30000;
    if (unlocked) { refresh(true); startLive(); }
    if (notify) toast('Open access is enabled. Shared editing is available to everyone.', 'ok', 4500);
  }
  var bootTries = 0;
  function boot() {
    if (LOCAL) { S.me = { displayName: 'Local dev', username: 'local', role: 'owner', status: 'approved' }; unlock(); return; }
    api('/api/me').then(function (d) {
      if (d.openAccess && d.user) { S.me = d.user; S.csrf = d.csrf; S.live = /[?&]poll=1/.test(location.search) ? 'poll' : d.live; S.pollMs = d.pollMs || 20000; unlock(); }
      else { enterOpenAccess(false); unlock(); }
    }, function (e) {
      bootTries = (bootTries || 0) + 1; if ((e.kind === 'network' || e.kind === 'timeout') && bootTries < 3) { setTimeout(boot, 1500 * bootTries); return; }
      enterOpenAccess(false); unlock();
      toast('The simulator is open. Shared bay images could not sync just now.', 'err', 6000);
    });
  }
  var unlocked = false;
  function unlock() {
    document.body.classList.add('lcdApp', isTouch ? 'lcdTouch' : 'lcdMouse');
    if (unlocked) { refresh(true); startLive(); return; }
    unlocked = true;
    if (resolveApp) resolveApp();
    buildDock(); wireDrop(); wireClicks(); wireFastTap(); bulkRestoreDrafts();
    if (!LOCAL) { loadState().then(startLive); registerSW(); }
  }

  // ---------- shared assignments + live sync ----------
  function loadState() {
    return api('/api/manifest.json').then(function (m) {
      S.cursor = m.cursor || 0;
      Object.keys(m.assignments || {}).forEach(function (id) { var a = m.assignments[id]; if (a.shared) { S.revs[id] = a.rev; S.current[id] = a; } });
      return api('/api/bays?since=-1').then(function (d) { Object.keys(d.shared).forEach(function (id) { S.revs[id] = d.shared[id].rev; }); });
    }).catch(handleAuthError);
  }
  function refresh(all) {
    if (LOCAL) return Promise.resolve();
    return api('/api/bays?since=' + (all ? -1 : S.cursor)).then(function (d) {
      S.cursor = d.cursor;
      Object.keys(d.shared).forEach(function (id) {
        var b = d.shared[id], cur = b.current;
        var changed = S.revs[id] !== b.rev; S.revs[id] = b.rev;
        if (!changed) return;
        S.current[id] = cur || null;
        if (S.previewing !== id && BI()) BI().applyShared(id, cur);
        else if (BI() && BI().previewBase) BI().previewBase(id, cur); // keep the photo that Cancel/Edit returns to in sync
        if (S.selected === id && card) renderCard();
      });
    }).catch(handleAuthError);
  }
  function handleAuthError(e) {
    if (e && e.status === 401 && S.me) { enterOpenAccess(false); if (card) renderCard(); return; }
    if (e && e.status === 403) { toast(e.message || 'That action is unavailable right now.', 'err'); return; }
    if (e) console.warn(e);
  }
  function startLive() {
    if (S.es) S.es.close(); S.es = null; clearInterval(S.poll);
    if (S.me && S.live !== 'poll' && window.EventSource) {
      S.es = new EventSource('/api/events');
      S.es.addEventListener('bays', function () { refresh(); });
      S.es.onerror = function () { refresh(); }; // a dropped stream may mean shared data needs to be refreshed
    }
    S.poll = setInterval(function () { if (!document.hidden) refresh(); }, S.es ? 60000 : S.pollMs);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && unlocked && !LOCAL) refresh(); });
  addEventListener('online', function () {
    if (!unlocked || LOCAL) return;
    api('/api/work/assignments').then(bulkFlushAssignmentChanges).catch(function () {});
  });


  // ---------- touch taps on app buttons ----------
  // iOS Safari only synthesizes `click` for single-finger, short, motionless taps, and drops it when a second finger is
  // down (e.g. thumb on the joystick), when the page is busy at touchend (WebGL frame), or when the finger moves a few
  // px. App buttons are therefore activated straight from touchend (a user-activation event, so file pickers still
  // open), per touch identifier, and the native click that may follow is swallowed so nothing fires twice.
  function wireFastTap() {
    if (wireFastTap.done) return; wireFastTap.done = true;
    var T = {}, lastBtn = null, lastAt = 0, SEL = 'button.lcdUi, .lcdUi button, .lcdUi .lcdItem, #lcdEditor button';
    function target(n) { var b = n && n.closest ? n.closest(SEL) : null; return b && !b.disabled ? b : null; }
    window.addEventListener('touchstart', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i], b = target(t.target);
        if (b) { var sc = b.closest('.lcdCardBody'); T[t.identifier] = { b: b, x: t.clientX, y: t.clientY, sc: sc, st: sc ? sc.scrollTop : 0 }; b.classList.add('lcdPress'); }
      }
    }, { capture: true, passive: true });
    function end(e, cancel) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i], s = T[t.identifier]; if (!s) continue; delete T[t.identifier];
        s.b.classList.remove('lcdPress');
        if (cancel || !s.b.isConnected || s.b.disabled) continue;
        var r = s.b.getBoundingClientRect(), pad = 12;
        if (t.clientX < r.left - pad || t.clientX > r.right + pad || t.clientY < r.top - pad || t.clientY > r.bottom + pad) continue;
        if (Math.hypot(t.clientX - s.x, t.clientY - s.y) > 30 && !/lcdItem/.test(s.b.className)) continue;
        if (/lcdItem/.test(s.b.className) && Math.abs(t.clientY - s.y) > 12) continue; // a scroll of the menu list, not a tap
        if (s.sc && (Math.abs(s.sc.scrollTop - s.st) > 2 || Math.hypot(t.clientX - s.x, t.clientY - s.y) > 10)) continue; // a scroll of the bay card, not a tap
        if (e.cancelable) e.preventDefault(); // no delayed native click/mouse emulation
        lastBtn = s.b; lastAt = Date.now(); s.b.click();
      }
    }
    window.addEventListener('touchend', function (e) { end(e, false); }, { capture: true, passive: false });
    window.addEventListener('touchcancel', function (e) { end(e, true); }, { capture: true, passive: true });
    window.addEventListener('click', function (e) {
      if (e.isTrusted && lastBtn && Date.now() - lastAt < 800 && (e.target === lastBtn || lastBtn.contains(e.target) || target(e.target) === lastBtn)) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
  }

  // ---------- dock (Menu; tap a bay to select / open its card) ----------
  function buildDock() {
    var dock = el('nav', { id: 'lcdDock', class: 'lcdUi', 'aria-label': 'Store actions' },
      el('img', { class: 'lcdDockBrand', src: '/assets/brand/monogram_from_original_gif.png', alt: 'Loose Change Depot' }),
      btn('Menu', 'menu', function (e) { e.preventDefault(); e.stopPropagation(); openMenu(); }, 'lcdDockMenu', { title: 'Open menu', 'aria-label': 'Open menu', 'aria-haspopup': 'dialog', 'aria-controls': 'lcdPanel', 'aria-expanded': 'false' }));
    if (!isTouch) dock.appendChild(el('span', { class: 'lcdHint', text: 'Click a bay to select it' }));
    document.body.appendChild(dock);
    if (isTouch) {
      var on = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
      var off = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
      var snd = document.createElement('button'); snd.type = 'button'; snd.id = 'lcdSnd'; snd.className = 'lcdUi';
      var hud = document.getElementById('hud'), positionSound = function () { if (hud) snd.style.top = Math.ceil(hud.getBoundingClientRect().bottom + 4) + 'px'; };
      var sync = function () { var m = document.getElementById('mSound'); var isOn = !m || m.classList.contains('on') || /on/i.test(m.textContent.replace('Sound', '')); snd.innerHTML = isOn ? on : off; snd.classList.toggle('off', !isOn); snd.setAttribute('aria-label', isOn ? 'Sound on (tap to mute)' : 'Sound off (tap to unmute)'); };
      snd.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); var m = document.getElementById('mSound'); if (m) m.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); setTimeout(sync, 50); });
      sync(); setInterval(sync, 2000); document.body.appendChild(snd); positionSound();
      if (hud && window.ResizeObserver) new ResizeObserver(positionSound).observe(hud);
      window.addEventListener('resize', positionSound, { passive: true });
    }
  }
  function wireClicks() {
    var c = document.getElementById('c'); if (!c) return;
    function mobileTapAt(x, y) {
      var selected = selectAt(true, x, y);
      if (selected || !isTouch || !BI() || !BI().pickId || (window.LCD_MODAL && LCD_MODAL.any()) || photoFlow || pv || edRoot) return selected;
      if (window.STORE3D && typeof STORE3D.mobileUseTarget === 'function') STORE3D.mobileUseTarget();
      return null;
    }
    var down = null;
    c.addEventListener('pointerdown', function (e) { down = { x: e.clientX, y: e.clientY, t: Date.now(), type: e.pointerType, locked: document.pointerLockElement === c }; }, { passive: true });
    c.addEventListener('pointerup', function (e) {
      if (!down) return; var d = down; down = null;
      if (Date.now() - d.t > 350 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) return;
      if (d.type === 'touch') { mobileTapAt(e.clientX, e.clientY); return; }
      // Desktop: while mouse-look is active a click selects the bay under the crosshair; in drag-look mode, the bay under the pointer.
      if (d.locked) { var copyPicking = !!copyTargetMode; if (selectAt(true) && !copyPicking) exitLock(); }
      else if (BI() && BI().pickShortcut && BI().pickShortcut(e.clientX, e.clientY)) selectAt(true, e.clientX, e.clientY);
      else if (window.STORE3D && STORE3D.ui && STORE3D.ui.drag) selectAt(true, e.clientX, e.clientY);
    }, { passive: true });
    // Mobile: #lookpad covers the canvas, so a quick single-finger tap on it (not a look-drag or pinch) selects the bay under the finger.
    var tp = {}, tap = null;
    function onPad(e) { return e.pointerType === 'touch' && e.target && e.target.closest && e.target.closest('#lookpad,.lookpad'); }
    document.addEventListener('pointerdown', function (e) { if (!onPad(e)) return; tp[e.pointerId] = 1; tap = Object.keys(tp).length === 1 ? { id: e.pointerId, x: e.clientX, y: e.clientY, t: Date.now() } : null; }, { capture: true, passive: true });
    document.addEventListener('pointermove', function (e) { if (tap && e.pointerId === tap.id && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 10) tap = null; }, { capture: true, passive: true });
    document.addEventListener('pointercancel', function (e) { delete tp[e.pointerId]; tap = null; }, { capture: true, passive: true });
    document.addEventListener('pointerup', function (e) {
      if (!(e.pointerId in tp)) return; delete tp[e.pointerId];
      var d = tap; if (!d || d.id !== e.pointerId) return; tap = null;
      if (Date.now() - d.t > 300 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return;
      mobileTapAt(e.clientX, e.clientY);
    }, { capture: true, passive: true });
  }
  var COPY_TARGET_MAX_DISTANCE = 10;
  function ensureCopyTargetBar() {
    if (copyTargetBar) return;
    copyTargetLabel = el('span', { class: 'lcdCopyModeText', role: 'status', 'aria-live': 'polite' });
    copyTargetCancel = btn('Cancel', 'x', function () { cancelCopyTargetMode(true); }, 'lcdGhost lcdCopyModeCancel');
    copyTargetBar = el('div', { id: 'lcdCopyMode', class: 'lcdUi lcdGlass', 'aria-label': 'Photo copy in progress' }, icon('image'), copyTargetLabel, copyTargetCancel);
    document.body.appendChild(copyTargetBar);
  }
  addEventListener('pointermove', function (e) {
    if (!copyTargetMode || isTouch || e.pointerType === 'touch') return;
    var target = e.target;
    if (target && target.closest && target.closest('#c,#lookpad,.lookpad')) copyTargetPointer = { x: e.clientX, y: e.clientY };
  }, { passive: true });
  function paintCopyTargetMode() {
    if (!copyTargetMode) return;
    ensureCopyTargetBar();
    var source = copyTargetMode.sourceId;
    copyTargetLabel.textContent = copyTargetMode.loading
      ? 'Preparing copy from ' + source + ' for ' + (copyTargetMode.targetBay || 'the selected bay') + ' · Esc to cancel'
      : 'Copying from ' + source + ' · Walk close to another bay, aim, then press E or click/tap · Esc to cancel';
  }
  function clearCopyTargetMode(cancelRequest) {
    if (cancelRequest) copyRequestSeq++;
    copyTargetMode = null;
    clearInterval(copyTargetTimer); copyTargetTimer = 0; copyTargetPointer = null;
    if (copyTargetBar) copyTargetBar.remove();
    copyTargetBar = copyTargetLabel = copyTargetCancel = null;
    if (BI() && BI().highlight) BI().highlight(null);
  }
  function cancelCopyTargetMode(notify) {
    if (!copyTargetMode) return;
    clearCopyTargetMode(true);
    if (notify) toast('Photo copy cancelled.', '', 2200);
  }
  function copyTargetUnderAim() {
    if (!copyTargetMode || copyTargetMode.loading || !BI() || !BI().pickId) return null;
    var pointerAim = !isTouch && copyTargetPointer && window.STORE3D && STORE3D.ui && STORE3D.ui.drag;
    var x = pointerAim ? copyTargetPointer.x : null, y = pointerAim ? copyTargetPointer.y : null;
    return BI().pickId(x, y, COPY_TARGET_MAX_DISTANCE);
  }
  function updateCopyTargetHighlight() {
    if (!copyTargetMode || copyTargetMode.loading || isTouch || !BI() || !BI().highlight) return;
    var id = copyTargetUnderAim(), info = id && BI().info(id);
    if (!info || !info.whole || id === copyTargetMode.sourceId) id = null;
    BI().highlight(id);
  }
  function beginCopyTargetMode(sourceId) {
    var source = BI() && BI().info(sourceId);
    if (!source || !source.whole) { toast('This bay photo is unavailable.', 'err'); return; }
    if (copyTargetMode) clearCopyTargetMode(true);
    closePanel(); closeCard();
    copyRequestSeq++;
    copyTargetPointer = null;
    copyTargetMode = { sourceId: sourceId, loading: false, targetBay: '' };
    paintCopyTargetMode();
    copyTargetTimer = setInterval(updateCopyTargetHighlight, 140);
  }
  function pickCopyTarget(x, y) {
    if (!copyTargetMode) return false;
    if (copyTargetMode.loading) return true;
    if (!BI() || !BI().pickId) { toast('The store is still loading. Try selecting the bay again.'); return true; }
    var id = BI().pickId(x, y, COPY_TARGET_MAX_DISTANCE);
    if (!id) { toast('Walk closer to a bay and aim at its shelves, then select it.', '', 3200); return true; }
    var target = BI().info(id);
    if (!target || !target.whole) { toast('Aim at a full bay photo surface.', '', 2600); return true; }
    if (id === copyTargetMode.sourceId) { toast('Choose a different bay for the copy.', '', 2600); return true; }
    copyTargetMode.loading = true; copyTargetMode.targetBay = target.bayId || id;
    copyTargetMode.requestId = ++copyRequestSeq;
    paintCopyTargetMode();
    copyCurrentPhoto(copyTargetMode.sourceId, id, copyTargetMode.requestId);
    return true;
  }
  function selectAt(quiet, x, y) {
    if (window.LCD_MODAL.any() || photoFlow || pv || edRoot) return null; // a modal, photo flow, editor or pending preview owns input
    if (copyTargetMode) return pickCopyTarget(x, y);
    if (!BI() || !BI().pickId) { toast('The store is still loading.'); return null; }
    if (photoInboxAssignId) {
      var target = BI().pickId(x, y);
      if (!target) { if (!quiet) toast('Select a mapped bay to sort this photo.'); return null; }
      var targetInfo = BI().info(target); if (targetInfo && !targetInfo.whole && targetInfo.wholeId) target = targetInfo.wholeId;
      openPhotoInboxAssignConfirm(target); return target;
    }
    var shortcut = BI().pickShortcut && BI().pickShortcut(x, y);
    if (shortcut) { openBulkFace(shortcut.aisle || shortcut.fixtureId, shortcut.face, shortcut.sortOrder); return true; }
    var id = BI().pickId(x, y);
    if (!id) { if (!quiet) toast('Face a bay so it\u2019s in the middle of the screen, then select it.'); return null; }
    if (isTouch && (LOCAL || S.me)) startPhotoNotice(id); else openCard(id);
    return id;
  }

  // ---------- bay card ----------
  var card = null, thumbUrl = null;
  var FIX = { gondola: 'Gondola', endcap: 'Endcap', island: 'Island', 'wall shelving': 'Wall' };
  function locationText(i) {
    var face = { W: 'west side', E: 'east side', N: 'north side', S: 'south side', EC: 'end' }[i.face] || '';
    var fx = (FIX[i.fixtureType] ? FIX[i.fixtureType] + ' ' : '') + String(i.fixtureId || i.aisle || '');
    return [fx + (face ? ', ' + face : ''), 'bay ' + i.bay, i.overstock ? 'top-stock / overstock' : '', i.category].filter(Boolean).join(' \u00b7 ');
  }
  function statusText(id) {
    var c = S.current[id];
    if (c) return S.me ? 'Updated by ' + (c.uploadedBy || 'someone') + ' \u00b7 ' + ago(c.uploadedAt) : 'Current shared merchandise image';
    var info = BI().info(id);
    if (info && info.custom && info.custom.localMirror) return 'Production snapshot photo';
    var k = BI().customKind(id);
    return { placeholder: 'Original placeholder \u00b7 no photo yet', local: 'Your photo \u00b7 saved in this browser (local dev)', shared: 'Shared photo', model: '3D merchandise \u00b7 no photo yet' }[k] || 'Original placeholder \u00b7 no photo yet';
  }
  function openCard(id) {
    var i = BI() && BI().info(id); if (!i) return;
    if (!i.whole && i.wholeId) i = BI().info(i.wholeId);
    if (!i || !i.whole) { toast('This spot has no bay photo target.', 'err'); return; }
    S.selected = i.id; BI().highlight(S.selected); renderCard();
  }
  function closeCard() { if (card) card.remove(); card = null; if (!pv) { S.selected = null; if (BI()) BI().highlight(null); } if (thumbUrl && thumbUrl.indexOf('blob:') === 0) URL.revokeObjectURL(thumbUrl); thumbUrl = null; }
  var hiddenInputs = {};
  function pickFile(camera, quick) {
    var k = camera ? 'cam' : quick ? 'quick' : 'lib', inp = hiddenInputs[k];
    if (!inp) {
      inp = hiddenInputs[k] = el('input', { type: 'file', accept: 'image/*', class: 'lcdHiddenInput', capture: camera ? 'environment' : null, 'aria-hidden': 'true', tabindex: '-1' });
      inp.addEventListener('change', function () { var f = inp.files && inp.files[0]; inp.value = ''; if (!f) { if (quick && photoFlow) restorePhotoChoice(); return; } if (camera || quick) { if (photoFlow) quickUpload(photoFlow.id, f); } else if (S.selected) openEditor(S.selected, f); });
      if (quick) inp.addEventListener('cancel', function () { if (photoFlow) restorePhotoChoice(); });
      document.body.appendChild(inp);
    }
    exitLock(); inp.click();
  }
  // Product guidance is loaded only when someone opens the bay guide. Mobile gets only the selected bay record.
  var localBayContextP = null, bayContextP = Object.create(null);
  function loadBayContext(id) {
    if (bayContextP[id]) return bayContextP[id];
    var request = LOCAL
      ? (localBayContextP || (localBayContextP = fetch('/assets/bay-imagery/bay-context.json', { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error('Bay guide unavailable (' + r.status + ')'); return r.json(); })
        .then(function (d) { return d.bays || {}; }, function (e) { localBayContextP = null; throw e; })))
        .then(function (all) { return all[id] || null; })
      : fetch('/api/bay-context/' + encodeURIComponent(id), { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) { var e = new Error('Bay guide unavailable (' + r.status + ')'); e.status = r.status; throw e; } return r.json(); });
    bayContextP[id] = request.catch(function (e) { delete bayContextP[id]; handleAuthError(e); throw e; });
    return bayContextP[id];
  }
  function bayGuideDetails(id, info, label, onRecord, onToggle, compact) {
    var content = el('div', { class: 'lcdCtxContent', 'aria-live': 'polite' }, el('p', { class: 'lcdSmall', text: 'Open to see the merchandise guide.' }));
    var guide = el('details', { class: 'lcdCtx lcdPhotoGuide' }, el('summary', { class: 'lcdCtxSummary' }, el('span', { text: label || 'Bay details' }), icon('back', 'lcdCtxChev')), content);
    guide.addEventListener('toggle', function () {
      if (onToggle) onToggle(guide.open);
      if (!guide.open || guide.dataset.loaded) return;
      guide.dataset.loaded = 'loading'; content.textContent = ''; content.appendChild(el('p', { class: 'lcdSmall', text: 'Loading guide…' }));
      loadBayContext(id).then(function (P) {
        if (!guide.isConnected) return;
        guide.dataset.loaded = '1'; content.textContent = '';
        if (!P) { content.appendChild(el('p', { class: 'lcdSmall', text: 'No merchandise notes are available for this bay.' })); return; }
        if (onRecord) onRecord(P);
        var badge = P.confidence === 'generated-fallback' ? el('span', { class: 'lcdBadge draft', text: 'Draft' })
          : P.confidence === 'proposed' ? el('span', { class: 'lcdBadge', text: 'Proposed' }) : null;
        content.appendChild(el('div', { class: 'lcdCtxHead' }, el('b', { text: P.category }), badge));
        content.appendChild(el('p', { class: 'lcdShort', text: P.shortDescription }));
        var layout = el('details', { class: 'lcdTechDisclosure' }, el('summary', { text: 'Bay layout details' }),
          el('div', { class: 'lcdTech', text: (advanced() ? 'Target ' + id + ' · ' : '') + info.width.toFixed(2) + ' × ' + info.height.toFixed(2) + ' m · ' + P.aspectRatio + ' · ' + P.pixelWidth + '×' + P.pixelHeight + ' px · ' + P.shelfCount + ' shelf rows' + (P.planLabels && P.planLabels.length ? ' · plan: ' + P.planLabels.join(', ') : '') }));
        if (compact) content.appendChild(el('details', { class: 'lcdTechDisclosure lcdLongGuide' }, el('summary', { text: 'More about this bay' }), el('p', { class: 'lcdNoteTxt', text: P.detailedDescription }), layout));
        else { content.appendChild(el('p', { class: 'lcdNoteTxt', text: P.detailedDescription })); content.appendChild(layout); }
      }, function (e) {
        if (!guide.isConnected) return;
        delete guide.dataset.loaded; content.textContent = ''; content.appendChild(el('p', { class: 'lcdSmall', text: e.message }));
      });
    });
    return guide;
  }
  var cardUi = { id: null, guideOpen: false, hist: false, scroll: 0 };
  function renderCard() {
    var id = S.selected, i = BI().info(id); if (!i) return;
    if (cardUi.id !== id) cardUi = { id: id, guideOpen: false, hist: false, scroll: 0 };
    var prevBody = card && card.querySelector('.lcdCardBody'); if (prevBody) cardUi.scroll = prevBody.scrollTop;
    if (card) card.remove();
    var shown = el('div', { class: 'lcdThumb lcdNoPhoto' + (i.width / i.height >= 1 ? ' wide' : ''), style: 'aspect-ratio:' + (i.width / i.height).toFixed(4) });
    shown.appendChild(el('div', { class: 'lcdThumbEmpty' }, icon('image'), el('span', { text: 'No photo yet' })));
    var hist = el('div', { class: 'lcdHist' });
    var catLine = el('div', { class: 'lcdCat', text: (i.overstock ? 'Top stock / overstock · ' : '') + (i.category || '') });
    var ctx = bayGuideDetails(id, i, 'What goes here?', function (P) {
      if (!card || S.selected !== id) return;
      if (P.location) card.querySelector('.lcdLoc').textContent = P.location;
      catLine.textContent = (i.overstock ? 'Top stock / overstock · ' : '') + P.category;
      body.scrollTop = cardUi.scroll;
    }, function (open) { cardUi.guideOpen = open; }, true);
    ctx.open = !!cardUi.guideOpen;
    var canRestore = !!S.current[id] || BI().customKind(id) === 'local';
    var canEditShared = true;
    var layerMate = BI().layerMate ? BI().layerMate(id) : null;
    var currentKind = S.current[id] ? 'shared' : BI().customKind(id);
    var hasCurrentPhoto = currentKind === 'shared' || currentKind === 'local' || currentKind === 'builtin';
    var layerBtn = layerMate ? btn(i.overstock ? 'Edit selling-shelf imagery' : 'Edit top-stock imagery', 'image', function () { openCard(layerMate); }, 'lcdGhost lcdSm lcdLayerToggle') : null;
    var restoreBtn = btn('Restore Original Placeholder', 'trash', function () { restorePlaceholder(id, restoreBtn); }, 'lcdGhost lcdDanger lcdPlaceholderBtn', { disabled: !canRestore, title: canRestore ? 'Restore only this bay to its original placeholder' : 'This bay already uses its original placeholder' });
    var editBtn = btn('Edit photo', 'sliders', function () { editCurrent(id); }, 'lcdGhost lcdSm lcdActEdit');
    var copyPhotoBtn = !isTouch && hasCurrentPhoto && canEditShared ? btn('Copy photo to another bay', 'image', function () { beginCopyTargetMode(id); }, 'lcdGhost lcdSm lcdCopyPhotoBtn') : null;
    var histBtn = btn('History', 'history', function () {
      if (hist.childNodes.length) { hist.textContent = ''; cardUi.hist = false; } else { cardUi.hist = true; loadHistory(id, hist); setTimeout(function () { if (hist.isConnected) hist.scrollIntoView({ block: 'nearest' }); }, 60); }
    }, 'lcdGhost');
    function openBayActions() {
      var photos = [];
      if (hasCurrentPhoto && canEditShared) photos.push(item('Edit current photo', 'sliders', function () { closePanel(); editCurrent(id); }));
      if (hasCurrentPhoto && canEditShared) photos.push(item('Copy photo to another bay', 'image', function () { closePanel(); beginCopyTargetMode(id); }));
      if (canEditShared) photos.push(item('Choose from library', 'image', function () { closePanel(); pickFile(false); }));
      if (LOCAL || S.me) photos.push(item('Photo history', 'history', function () { closePanel(); histBtn.click(); }));
      if (layerMate && canEditShared) photos.push(item(i.overstock ? 'Edit selling-shelf photo' : 'Edit top-stock photo', 'image', function () { closePanel(); openCard(layerMate); }));
      var bayRows = [item('Go to this bay', 'go', function () { closePanel(); closeCard(); if (window.STORE3D && STORE3D.teleport) STORE3D.teleport(i.approachX, i.approachY, i.viewYaw, 0); })];
      if (canRestore && canEditShared) bayRows.push(item('Restore original placeholder', 'trash', function () { closePanel(); restorePlaceholder(id, null); }));
      openPanel('Bay options', el('div', { class: 'lcdCol lcdMenuGroups' }, menuSection('Photos', photos), menuSection('Bay', bayRows)), null, (i.bayId || id) + ' · ' + (i.category || ''));
    }
    var body = el('div', { class: 'lcdCardBody' },
      el('div', { class: 'lcdThumbRow', hidden: !hasCurrentPhoto }, shown, el('div', { class: 'lcdStatus', text: statusText(id) }), isTouch ? null : editBtn),
      isTouch ? null : layerBtn, copyPhotoBtn, isTouch ? null : restoreBtn, ctx, isTouch ? null : hist);
    var primaryAction = isTouch
      ? btn('Take photo', 'camera', function () { startPhotoNotice(id); }, 'lcdPrimary lcdActPhoto')
      : btn('Replace photo', 'upload', function () { pickFile(false); }, 'lcdPrimary lcdActPhoto');
    var actions = isTouch
      ? el('div', { class: 'lcdCardActions lcdCardActionsMobile' }, primaryAction, btn('More', 'menu', openBayActions, 'lcdGhost lcdActMore'))
      : el('div', { class: 'lcdCardActions' }, primaryAction, canEditShared ? btn('Library', 'image', function () { pickFile(false); }, 'lcdActLib') : null, histBtn,
        btn('Go to', 'go', function () { if (window.STORE3D && STORE3D.teleport) STORE3D.teleport(i.approachX, i.approachY, i.viewYaw, 0); }, 'lcdGhost lcdActGo'));
    card = el('section', { id: 'lcdCard', class: 'lcdUi lcdGlass', role: 'dialog', 'aria-label': 'Bay ' + (i.bayId || id) },
      el('header', { class: 'lcdCardHead' },
        el('div', null, el('div', { class: 'lcdChip', text: id }), el('div', { class: 'lcdLoc', text: locationText(i).split(' · ').slice(0, 2).join(' · ') }), catLine),
        el('button', { type: 'button', class: 'lcdIconBtn lcdClose', 'aria-label': 'Close', onclick: closeCard }, icon('x'))),
      body, actions, isTouch || !canEditShared ? null : el('div', { class: 'lcdDropHint', text: 'or drop an image anywhere' }));
    document.body.appendChild(card);
    body.scrollTop = cardUi.scroll;
    // Touches that start in the card never drive the 3D look/joystick: release any held input and keep the event local.
    ['touchstart', 'pointerdown'].forEach(function (ev) { card.addEventListener(ev, function (e) { e.stopPropagation(); if (ev === 'touchstart' && window.mobileReleaseInput) window.mobileReleaseInput(); }, { passive: true }); });
    if (cardUi.hist) loadHistory(id, hist);
    BI().thumbUrl(id).then(function (u) {
      if (!u || !card || S.selected !== id) return;
      if (thumbUrl && thumbUrl !== u && thumbUrl.indexOf('blob:') === 0) URL.revokeObjectURL(thumbUrl);
      thumbUrl = u;
      var im = el('img', { alt: 'Current photo of bay ' + (i.bayId || id), decoding: 'async' });
      im.onload = function () { shown.textContent = ''; shown.classList.remove('lcdNoPhoto'); shown.appendChild(im); }; im.src = u;
    });
  }
  function applyPreset(id, preset, button, box) {
    if (!confirm('Use “' + (preset.category || preset.filename || 'packaged image') + '” as the selected image for ' + id + '? The current image stays in History.')) return;
    if (button) button.disabled = true;
    var info = BI().info(id), fit = preset.fit || 'cover';
    if (fit === 'shelves' && info && !info.whole) fit = 'cover';
    var done = LOCAL
      ? BI().applyPreset(id, preset, fit).then(function () { toast('Packaged image selected for ' + id + '.', 'ok'); return true; })
      : fetch(preset.url, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('Could not load the packaged image (' + r.status + ').'); return r.blob(); })
        .then(function (blob) { return publish({ id: id, blob: blob, fit: fit, rails: preset.rails }, 'Packaged preset: ' + (preset.category || preset.filename || preset.id)); });
    done.then(function (ok) { if (button) button.disabled = false; if (ok && S.selected === id) renderCard(); else if (box && box.isConnected) loadHistory(id, box); }, function (e) { if (button) button.disabled = false; toast(e.message || 'Could not select that packaged image.', 'err'); });
  }
  function appendPresets(id, box) {
    var presets = BI() && BI().presets ? BI().presets() : [];
    if (!presets.length) { box.appendChild(el('p', { class: 'lcdSmall lcdPresetWait', text: 'Packaged image presets are loading…' })); return; }
    box.appendChild(el('p', { class: 'lcdSmall lcdPresetTitle', text: 'Packaged image presets · ' + presets.length + ' available' }));
    presets.forEach(function (p) {
      var use = btn('Use', null, function () { applyPreset(id, p, use, box); }, 'lcdGhost lcdSm', { 'data-preset-id': p.id, 'aria-label': 'Use packaged preset ' + (p.category || p.id) });
      box.appendChild(el('div', { class: 'lcdVer lcdPreset' },
        el('img', { src: p.url, alt: '', loading: 'lazy' }),
        el('div', null, el('b', { text: p.category || p.id }), el('span', { text: 'Preset from ' + p.id }), el('span', { text: p.filename || '' })), use));
    });
  }
  function loadHistory(id, box) {
    box.textContent = '';
    if (LOCAL) {
      var localRestore = btn('Restore Original Placeholder', 'trash', function () { restorePlaceholder(id, localRestore); }, 'lcdGhost lcdDanger lcdSm', { disabled: BI().customKind(id) !== 'local' });
      box.appendChild(localRestore);
      box.appendChild(el('p', { class: 'lcdSmall', text: 'Earlier local images remain available here after a replacement or placeholder reset.' }));
      BI().localHistory(id).then(function (versions) {
        if (!box.isConnected) return;
        if (!versions.length) box.appendChild(el('p', { class: 'lcdSmall', text: 'No earlier local images yet.' }));
        versions.forEach(function (v) {
          var im = el('img', { alt: '', loading: 'lazy' });
          BI().historyUrl(v).then(function (u) { if (u) { im.onload = im.onerror = function () { if (u.indexOf('blob:') === 0) URL.revokeObjectURL(u); }; im.src = u; } });
          var use = btn('Use', null, function () {
            if (!confirm('Restore this earlier image for ' + id + '? The current image stays in History.')) return;
            use.disabled = true;
            BI().restoreLocalVersion(id, v.key).then(function () { toast('Earlier image restored for ' + id + '.', 'ok'); if (S.selected === id) renderCard(); }, function (e) { use.disabled = false; toast(e.message || 'Could not restore this image.', 'err'); });
          }, 'lcdGhost lcdSm', { 'aria-label': 'Restore earlier image from ' + when(v.archivedAt || v.updated || 0) });
          box.appendChild(el('div', { class: 'lcdVer lcdLocalVer' }, im, el('div', null, el('b', { text: v.filename || 'Saved image' }), el('span', { text: when(v.archivedAt || v.updated || 0) }), v.note ? el('span', { text: v.note }) : null), use));
        });
        appendPresets(id, box);
      }, function (e) { box.appendChild(el('p', { class: 'lcdSmall', text: e.message || 'Local image history is unavailable.' })); appendPresets(id, box); });
      return;
    }
    var reset = btn('Restore Original Placeholder', 'trash', function () { restorePlaceholder(id, reset, null, box); }, 'lcdGhost lcdDanger lcdSm', { disabled: !S.current[id] });
    box.appendChild(reset);
    box.appendChild(el('p', { class: 'lcdSmall', text: 'Restoring the original placeholder keeps every photo revision in History.' }));
    box.appendChild(el('p', { class: 'lcdSmall lcdHistoryLoading', text: 'Loading…' }));
    api('/api/bays/' + encodeURIComponent(id) + '/versions').then(function (d) {
      if (!box.isConnected) return;
      reset.disabled = !d.current;
      box.querySelector('.lcdHistoryLoading').remove();
      if (!d.versions.length) box.appendChild(el('p', { class: 'lcdSmall', text: 'No shared photos yet.' }));
      d.versions.forEach(function (v) {
        var isCur = v.id === d.current;
        box.appendChild(el('div', { class: 'lcdVer' + (isCur ? ' cur' : '') },
          el('img', { src: v.url, alt: '', loading: 'lazy' }),
          el('div', null, el('b', { text: v.uploadedBy }), el('span', { text: when(v.uploadedAt) }), v.note ? el('span', { text: v.note }) : null),
          isCur ? el('em', { text: 'Current' }) : btn('Use', null, function () { restore(id, v.id, d.rev, box); }, 'lcdGhost lcdSm')));
      });
      appendPresets(id, box);
    }, function (e) { if (!box.isConnected) return; var loading = box.querySelector('.lcdHistoryLoading'); if (loading) loading.textContent = e.message; handleAuthError(e); appendPresets(id, box); });
  }

  function restore(id, versionId, rev, box) {
    // Restoring the bay that is being previewed: drop the unpublished preview first so the confirm bar can't publish over the restore or fall back to the pre-restore photo.
    if (S.previewing === id && pv && pv.cancelPreview) { pv.cancelPreview(); rev = S.revs[id] != null ? S.revs[id] : rev; }
    return api('/api/bays/' + encodeURIComponent(id) + '/restore', { method: 'POST', json: { versionId: versionId, baseRev: rev } })
      .then(function () { toast('Done. Everyone will see the change.', 'ok'); return refresh().then(function () { return true; }); }, function (e) { if (e.status === 409) { toast('Someone else just changed this bay. Showing the latest.', 'err'); return refresh().then(function () { return false; }, function () { return false; }); } toast(e.message, 'err'); return false; })
      .then(function (ok) { if (box && box.isConnected) loadHistory(id, box); return ok; });
  }
  function restorePlaceholder(id, button, rev, box) {
    var shared = !!S.current[id], local = !shared && BI().customKind(id) === 'local';
    if (!shared && !local) { toast('This bay already uses its original placeholder.'); return Promise.resolve(false); }
    var message = shared
      ? 'Restore the original placeholder for ' + id + '? This changes only this bay. Its current shared photo stays in History.'
      : 'Restore the original placeholder for ' + id + '? Its current local photo stays in History.';
    if (!confirm(message)) return Promise.resolve(false);
    if (button) button.disabled = true;
    if (local) return BI().removeLocal(id).then(function () { toast('Original placeholder restored for ' + id + '.', 'ok'); if (S.selected === id) renderCard(); return true; }, function (e) { if (button) button.disabled = false; toast(e.message || 'Could not restore this bay.', 'err'); return false; });
    return restore(id, null, rev == null ? (S.revs[id] || 0) : rev, box).then(function (ok) { if (!ok) { if (button) button.disabled = false; return false; } if (S.selected === id) renderCard(); return true; }, function (e) { if (button) button.disabled = false; toast(e.message || 'Could not restore this bay.', 'err'); return false; });
  }

  // ---------- drag and drop (desktop) ----------
  function wireDrop() {
    var veil = null, depth = 0;
    function hasFile(e) { return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0; }
    function show() {
      if (veil) return;
      var i = S.selected && BI().info(S.selected);
      veil = el('div', { id: 'lcdDrop', class: 'lcdUi' }, el('div', null, icon('upload'), el('b', { text: i ? 'Drop to replace bay ' + (i.bayId || S.selected) : 'Drop to replace the bay you\u2019re facing' })));
      document.body.appendChild(veil);
    }
    function hide() { depth = 0; if (veil) veil.remove(); veil = null; }
    addEventListener('dragenter', function (e) { if (!hasFile(e) || edRoot) return; e.preventDefault(); depth++; show(); });
    addEventListener('dragover', function (e) { if (!hasFile(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = edRoot ? 'none' : 'copy'; });
    addEventListener('dragleave', function (e) { if (!veil) return; if (--depth <= 0) hide(); });
    addEventListener('drop', function (e) {
      if (!hasFile(e)) return; e.preventDefault(); hide(); if (edRoot) return;
      var f = Array.prototype.find.call(e.dataTransfer.files, function (x) { return /^image\//.test(x.type); });
      if (!f) { toast('That isn\u2019t an image file.', 'err'); return; }
      if (!S.selected && !selectAt(true)) { toast('Select a bay first, then drop the photo.', 'err'); return; }
      openEditor(S.selected, f);
    });
  }

  // ---------- photo editor ----------
  var ed = null, edRoot = null;
  function srcW(im) { return im.naturalWidth || im.width; } function srcH(im) { return im.naturalHeight || im.height; }
  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { im._lcdObjectUrl = u; resolve(im); }; im.onerror = function () { URL.revokeObjectURL(u); reject(new Error('That photo could not be opened. Try another one.')); };
      im.decoding = 'async'; im.src = u; // browsers apply EXIF orientation when drawing
    });
  }
  function openEditor(id, file, opts) {
    var info = BI().info(id); if (!info) return;
    if (!/^image\//.test(file.type || 'image/')) { toast('Choose an image file.', 'err'); return; }
    if (file.size > 40 * 1024 * 1024) { toast('That file is too large (40 MB max).', 'err'); return; }
    exitLock();
    loadImage(file).then(function (im) {
      var aspect = Math.max(.25, Math.min(8, info.width / info.height));
      ed = { id: id, info: info, im: im, raw: im, aspect: aspect, rot: 0, fine: 0, zoom: 1, ox: 0, oy: 0, sx: 100, sy: 100, kv: 0, kh: 0, skx: 0, sky: 0, flip: false, bright: 0, contrast: 0, shelves: !!(opts && opts.shelves), fit: 'stretch', mode: 'corners', quad: null, editing: !!(opts && opts.editing),
        origFrom: (opts && opts.origFrom) || null, localOriginal: (opts && opts.localOriginal) || null, fromPublished: !!(opts && opts.fromPublished), copyingFrom: (opts && opts.copyingFrom) || null };
      // Re-apply the adjustments saved with the version (non-destructive re-edit from the stored original).
      var E = opts && opts.edit;
      if (E) {
        ['rot', 'fine', 'zoom', 'ox', 'oy', 'sx', 'sy', 'kv', 'kh', 'skx', 'sky', 'bright', 'contrast'].forEach(function (k) { if (typeof E[k] === 'number') ed[k] = E[k]; });
        if (typeof E.flip === 'boolean') ed.flip = E.flip; if (E.fit === 'fit' || E.fit === 'fill' || E.fit === 'stretch') ed.fit = E.fit; if (typeof E.shelves === 'boolean') ed.shelves = E.shelves;
        if (E.quad && E.quad.length === 4) { try { var q = E.quad; if (E.ow && E.oh && (E.ow !== srcW(im) || E.oh !== srcH(im))) { var fx = srcW(im) / E.ow, fy = srcH(im) / E.oh; q = q.map(function (p) { return [p[0] * fx, p[1] * fy]; }); } ed.appliedQuad = q.map(function (p) { return p.slice(); }); ed.quad = q.map(function (p) { return p.slice(); }); ed.mode = 'corners'; } catch (x) { } }
        else ed.mode = 'crop';
      }
      try { buildEditor(); } catch (x) { console.error(x); closeEditor(); toast('The photo editor could not open (' + (x && x.message || 'error') + '). Reload and try again.', 'err', 7000); return; }
      if (ed.fromPublished) toast('No original was stored for this photo, so the current photo is used as the original.', '', 4200);
    }, function (e) { toast(e.message, 'err'); });
  }
  // Mobile camera capture keeps the full frame. The only publish step is the
  // user's confirmation; four-point alignment stays in Edit photo.
  function quickFrameBlob(im) {
    var tries = [[2048, .88], [2048, .78], [1792, .82], [1536, .8], [1280, .76]], iw = srcW(im), ih = srcH(im);
    function step(i) {
      if (i >= tries.length) return Promise.reject(new Error('Could not prepare the full photo. Try another image.'));
      var max = tries[i][0], q = tries[i][1], k = Math.min(1, max / Math.max(iw, ih));
      var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(iw * k)); c.height = Math.max(1, Math.round(ih * k));
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      function encode(type) { return toBlob(c, type, q).then(function (b) { return b && b.type === type ? b : null; }); }
      return encode('image/webp').then(function (b) { return b || encode('image/jpeg'); }).then(function (b) {
        return b && b.size < 4 * 1024 * 1024 ? { blob: b, width: c.width, height: c.height } : step(i + 1);
      });
    }
    return step(0);
  }
  function drawPhotoFlow(phase, panel) {
    if (photoFlow) photoFlow.phase = phase;
    if (!quickUploadRoot) {
      quickUploadRoot = el('div', { id: 'lcdQuickUpload', class: 'lcdUi', role: 'dialog', 'aria-modal': 'true' });
      ['touchstart', 'pointerdown', 'wheel'].forEach(function (name) { quickUploadRoot.addEventListener(name, function (e) { e.stopPropagation(); if (name === 'touchstart' && window.mobileReleaseInput) window.mobileReleaseInput(); }, { passive: name !== 'wheel' }); });
      document.body.appendChild(quickUploadRoot);
    }
    quickUploadRoot.classList.toggle('lcdPhotoChoice', phase === 'choice');
    quickUploadRoot.classList.toggle('lcdPhotoConfirm', phase === 'confirm' || phase === 'uploading');
    quickUploadRoot.setAttribute('aria-labelledby', 'lcdQuickTitle');
    quickUploadRoot.textContent = '';
    quickUploadRoot.appendChild(panel);
  }
  function photoPanel(title, message, actions, image, extra) {
    return el('div', { class: 'lcdQuickCard lcdGlass lcdPhotoCard' }, image || null,
      el('div', { class: 'lcdQuickBody' }, el('b', { id: 'lcdQuickTitle', text: title }), el('p', { class: 'lcdSmall', text: message }), extra || null, actions));
  }
  function startPhotoNotice(id) {
    if (photoFlow) return;
    var info = BI() && BI().info(id); if (!info) return;
    if (!info.whole && info.wholeId) { id = info.wholeId; info = BI().info(id); }
    if (!info || !info.whole) { toast('This spot has no full-bay photo target.', 'err'); return; }
    closeCard();
    photoFlow = { id: id, info: info, phase: 'choice', view: null, file: null, fileUrl: null, sourceImage: null, out: null, busy: false };
    S.selected = id; BI().highlight(id); releaseInput(); exitLock(); document.body.classList.add('lcdPhotoMode');
    renderPhotoChoice();
  }
  function enterPhotoMode() {
    if (!photoFlow) return;
    if (!photoFlow.view) photoFlow.view = window.STORE3D && STORE3D.photoView ? STORE3D.photoView(true) : null;
    photoFlow.phase = 'camera'; document.body.classList.add('lcdPhotoMode'); releaseInput();
    if (isTouch) walkBeginCamera(null, null, false, { id: photoFlow.id, bay: photoFlow.info.bayId, category: photoFlow.info.category || '' });
    else pickFile(true, true);
  }
  function choosePhotoUpload() {
    if (!photoFlow) return;
    photoFlow.phase = 'library';
    pickFile(false, true);
  }
  function restorePhotoChoice() {
    if (!photoFlow || photoFlow.phase === 'choice') return;
    if (photoFlow.view && window.STORE3D && STORE3D.photoView) STORE3D.photoView(false, photoFlow.view);
    photoFlow.view = null;
    renderPhotoChoice();
  }
  function renderPhotoChoice() {
    if (!photoFlow) return;
    var actions = el('div', { class: 'lcdQuickActions' },
      btn('Take photo', 'camera', enterPhotoMode, 'lcdPrimary'),
      btn('Upload photo', 'image', choosePhotoUpload, 'lcdGhost'),
      btn('Back to store', 'back', leavePhotoFlow, 'lcdGhost lcdChoiceBack'));
    drawPhotoFlow('choice', photoPanel('Add a photo to this bay', 'Use your phone’s 0.5× or ultra-wide lens if available. Keep all four bay edges in frame; the full image stays uncropped and can be aligned later in Edit photo.', actions));
  }
  function releasePhotoAssets(flow) {
    if (!flow) return;
    if (flow.fileUrl) { URL.revokeObjectURL(flow.fileUrl); flow.fileUrl = null; }
    if (flow.sourceImage && flow.sourceImage._lcdObjectUrl) URL.revokeObjectURL(flow.sourceImage._lcdObjectUrl);
    flow.sourceImage = null;
  }
  function finishPhotoFlow() {
    if (!photoFlow) return;
    var flow = photoFlow; releasePhotoAssets(flow); photoFlow = null;
    if (quickUploadRoot) quickUploadRoot.remove(); quickUploadRoot = null;
    document.body.classList.remove('lcdPhotoMode');
    if (flow.view && window.STORE3D && STORE3D.photoView) STORE3D.photoView(false, flow.view);
    closeCard(); releaseInput();
  }
  function leavePhotoFlow() { finishPhotoFlow(); }
  function quickUpload(id, file) {
    if (!photoFlow || photoFlow.id !== id) return;
    if (!/^image\//.test(file.type || 'image/')) { toast('Choose an image file.', 'err'); return; }
    if (file.size > 40 * 1024 * 1024) { toast('That photo is too large (40 MB max).', 'err'); return; }
    releasePhotoAssets(photoFlow); photoFlow.file = file; photoFlow.fileUrl = URL.createObjectURL(file); photoFlow.out = null; photoFlow.busy = false;
    renderPhotoConfirmation();
  }
  function renderPhotoConfirmation(error) {
    if (!photoFlow || !photoFlow.fileUrl) return;
    var flow = photoFlow;
    var actions = el('div', { class: 'lcdQuickActions' });
    var image = el('img', { class: 'lcdQuickImage', src: flow.fileUrl, alt: 'Full-frame bay photo to upload' });
    function prepare() {
      return loadImage(flow.file).then(function (im) {
        flow.sourceImage = im;
        return quickFrameBlob(im).then(function (frame) {
          return originalBlob(im, frame.blob.size).then(function (original) {
            if (!original) throw new Error('Could not keep the full-frame original, so nothing was uploaded. Try another photo.');
            var edit = { fit: 'fit', ow: original.w, oh: original.h, shelves: false };
            flow.out = { id: flow.id, info: flow.info, blob: frame.blob, width: frame.width, height: frame.height, fit: 'cover', edit: edit,
              original: LOCAL ? original.blob : original, keepOriginal: true };
            return flow.out;
          });
        });
      });
    }
    function showError(e) {
      if (!photoFlow) return;
      flow.busy = false;
      var retry = btn('Retry upload', 'upload', run, 'lcdPrimary');
      var retake = btn('Retake photo', 'camera', retakePhoto, 'lcdGhost');
      var back = btn('Back to store', 'back', leavePhotoFlow, 'lcdGhost');
      drawPhotoFlow('confirm', photoPanel('Photo not published', (e && e.message) || 'Upload did not finish. Retry this photo or take another.', el('div', { class: 'lcdQuickActions' }, retry, retake, back), image));
    }
    function uploading() {
      var statusBusy = el('p', { class: 'lcdSmall lcdQuickStatus', role: 'status', 'aria-live': 'polite', text: flow.out ? 'Publishing the photo…' : 'Preparing the full frame…' });
      drawPhotoFlow('uploading', photoPanel('Publishing photo', 'Saving the full photo to bay ' + (flow.info.bayId || flow.id) + '.', el('div', { class: 'lcdQuickActions' }, statusBusy, el('span', { class: 'lcdQuickSpinner', 'aria-hidden': 'true' })), image));
    }
    function run() {
      if (flow.busy) return;
      flow.busy = true; uploading();
      (flow.out ? Promise.resolve(flow.out) : prepare()).then(function (out) {
        if (!photoFlow) return false;
        flow.out = out; out.quickConflict = false; return publish(out, '', { quickPhoto: true });
      }).then(function (ok) {
        if (!photoFlow) return;
        if (ok) finishPhotoFlow(); else showError(new Error(flow.out && flow.out.quickConflict ? 'This bay changed while your photo was being prepared. The newer photo was kept. Tap Retry upload only if you still want to replace it.' : 'Upload did not finish. Retry this photo or take another.'));
      }, showError);
    }
    function retakePhoto() {
      if (!photoFlow) return;
      releasePhotoAssets(flow); flow.file = null; flow.out = null; flow.busy = false; flow.phase = 'capture';
      enterPhotoMode();
    }
    actions.appendChild(btn('Confirm & publish', 'check', run, 'lcdPrimary'));
    actions.appendChild(btn('Retake photo', 'camera', retakePhoto, 'lcdGhost'));
    actions.appendChild(btn('Cancel', 'x', leavePhotoFlow, 'lcdGhost'));
    drawPhotoFlow('confirm', photoPanel('Publish this photo?', 'Bay ' + (flow.info.bayId || flow.id) + ' · full frame · no crop. You can align it later.', actions, image));
  }
  // Edit the bay's CURRENT photo: load it into the same editor; publishing goes through the normal shared upload (new version, old one stays in History).
  function editCurrent(id) {
    if (LOCAL && BI().localOriginal) {
      BI().localOriginal(id).then(function (source) {
        if (!source) { editCurrentFromUrl(id); return; }
        var type = source.blob.type || 'image/webp', ext = type.split('/')[1] || 'webp';
        var file = new File([source.blob], 'original-' + id + '.' + ext, { type: type });
        if (card) { card.remove(); card = null; }
        openEditor(id, file, { editing: true, localOriginal: source.blob, edit: source.edit || null, shelves: !!(source.edit && source.edit.shelves) });
      }, function () { editCurrentFromUrl(id); });
      return;
    }
    editCurrentFromUrl(id);
  }
  function editCurrentFromUrl(id) {
    var u0 = null, cur = S.current[id], useOrig = !!(cur && cur.originalUrl);
    (useOrig ? Promise.resolve(cur.originalUrl) : BI().thumbUrl(id)).then(function (u) {
      if (!u) throw new Error('This bay has no photo to edit yet.');
      u0 = u; var same = u.indexOf('blob:') === 0 || new URL(u, location.href).origin === location.origin;
      return fetch(u, same ? { credentials: 'same-origin' } : { mode: 'cors' });
    }).then(function (r) { if (!r.ok) { var e = new Error('Could not load the current photo (' + r.status + ').'); e.status = r.status; throw e; } return r.blob(); })
      .then(function (b) {
        if (u0 && u0.indexOf('blob:') === 0) URL.revokeObjectURL(u0);
        var f = new File([b], 'edited-' + id + '.webp', { type: /^image\//.test(b.type) ? b.type : 'image/webp' });
        if (card) { card.remove(); card = null; }
        openEditor(id, f, useOrig ? { editing: true, origFrom: cur.id, edit: cur.edit || null, shelves: !!(cur.edit && cur.edit.shelves) }
          : { editing: true, fromPublished: true, shelves: (BI().customFit ? BI().customFit(id) : '') === 'shelves' });
      }, function (e) { handleAuthError(e); toast(e.message || 'Could not load the current photo.', 'err'); });
  }
  function copyCurrentPhoto(sourceId, targetId, requestId) {
    var target = BI().info(targetId);
    if (!target || targetId === sourceId) { toast('Choose a different bay.', 'err'); return; }
    function launch(source) {
      if (requestId != null && requestId !== copyRequestSeq) return;
      if (!source || !source.blob) throw new Error('The source photo could not be loaded.');
      var blob = source.blob, type = /^image\//.test(blob.type || '') ? blob.type : 'image/webp';
      var file = new File([blob], 'copy-' + sourceId + '.' + (type.split('/')[1] || 'webp'), { type: type });
      if (card) { card.remove(); card = null; }
      if (requestId != null) clearCopyTargetMode(false);
      openEditor(targetId, file, { editing: true, copyingFrom: sourceId, localOriginal: source.localOriginal || null, edit: source.edit || null, shelves: !!(source.edit && source.edit.shelves) || !!source.shelves, fromPublished: !!source.fromPublished });
    }
    function loadCurrent() {
      var current = S.current[sourceId], useOriginal = !!(current && current.originalUrl);
      return (useOriginal ? Promise.resolve(current.originalUrl) : BI().thumbUrl(sourceId)).then(function (url) {
        if (!url) throw new Error('This bay has no photo to copy.');
        var objectUrl = url.indexOf('blob:') === 0, same = objectUrl || new URL(url, location.href).origin === location.origin;
        return fetch(url, same ? { credentials: 'same-origin' } : { mode: 'cors' }).then(function (response) {
          if (!response.ok) throw new Error('Could not load the source photo (' + response.status + ').');
          return response.blob();
        }).then(function (blob) {
          if (objectUrl) URL.revokeObjectURL(url);
          return { blob: blob, edit: useOriginal ? current.edit || null : null, fromPublished: !useOriginal, shelves: BI().customFit ? BI().customFit(sourceId) === 'shelves' : false };
        }, function (error) { if (objectUrl) URL.revokeObjectURL(url); throw error; });
      });
    }
    var storedOriginal = LOCAL && BI().localOriginal ? BI().localOriginal(sourceId).catch(function () { return null; }) : Promise.resolve(null);
    storedOriginal.then(function (original) {
      if (original && original.blob) return { blob: original.blob, localOriginal: original.blob, edit: original.edit || null };
      return loadCurrent();
    }).then(launch).catch(function (error) {
      if (requestId != null && requestId !== copyRequestSeq) return;
      if (requestId != null && copyTargetMode && copyTargetMode.requestId === requestId) { copyTargetMode.loading = false; copyTargetMode.targetBay = ''; paintCopyTargetMode(); }
      toast(error.message || 'Could not copy this photo.', 'err');
    });
  }
  function closeEditor() { if (edRoot) edRoot.remove(); edRoot = null; ed = null; window.LCD_MODAL.set('editor', false); removeEventListener('resize', onEdResize); }
  var onEdResize = function () {};
  function frameRect(W, H) {
    var pad = Math.round(Math.min(W, H) * .06), w = W - pad * 2, h = H - pad * 2;
    if (w / h > ed.aspect) w = h * ed.aspect; else h = w / ed.aspect;
    return { x: (W - w) / 2, y: (H - h) / 2, w: w, h: h, cx: W / 2, cy: H / 2 };
  }
  // Keystone (vertical / horizontal perspective, like Photos): warp the source through a trapezoid; cached, low-res for live preview, full-res for output.
  function geomIm(full) {
    var kv = +ed.kv || 0, kh = +ed.kh || 0; if (!kv && !kh) return ed.im;
    var key = kv + ',' + kh + (full ? 'F' : 'P') + ',' + srcW(ed.im) + 'x' + srcH(ed.im);
    if (ed._gk === key && ed._gi) return ed._gi;
    var src = ed.im, iw = srcW(src), ih = srcH(src), lim = full ? 2400 : 900;
    if (Math.max(iw, ih) > lim) { var k = lim / Math.max(iw, ih), c = document.createElement('canvas'); c.width = Math.round(iw * k); c.height = Math.round(ih * k); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); src = c; iw = c.width; ih = c.height; }
    var a = Math.abs(kv) / 100 * .35, b = Math.abs(kh) / 100 * .35;
    var tIn = kv > 0 ? a * iw : 0, bIn = kv < 0 ? a * iw : 0, lIn = kh > 0 ? b * ih : 0, rIn = kh < 0 ? b * ih : 0;
    var q = [[tIn, lIn], [iw - tIn, rIn], [iw - bIn, ih - rIn], [bIn, ih - lIn]];
    try { ed._gi = warpQuad(src, q); ed._gk = key; return ed._gi; } catch (e) { return ed.im; }
  }
  function drawPhoto(ctx, f, full) {
    var im = geomIm(full), iw = srcW(im), ih = srcH(im), ang = (ed.rot + ed.fine) * Math.PI / 180;
    var quarter = (ed.rot / 90) % 2 !== 0, rw = quarter ? ih : iw, rh = quarter ? iw : ih, k;
    if (ed.fit === 'fit') k = Math.min(f.w / rw, f.h / rh) * ed.zoom;
    else {
      var fineGrow = Math.abs(Math.cos(ed.fine * Math.PI / 180)) + Math.abs(Math.sin(ed.fine * Math.PI / 180)) * Math.max(f.w / f.h, f.h / f.w);
      k = Math.max(f.w / rw, f.h / rh) * ed.zoom * fineGrow;
    }
    ctx.save(); ctx.translate(f.cx + ed.ox * f.w, f.cy + ed.oy * f.w); ctx.scale((ed.sx || 100) / 100, (ed.sy || 100) / 100); if (ed.skx || ed.sky) ctx.transform(1, Math.tan((ed.sky || 0) / 100 * .5), Math.tan((ed.skx || 0) / 100 * .5), 1, 0, 0); ctx.rotate(ang);
    if (ed.fit === 'stretch') { var zx = ((quarter ? f.h : f.w) / iw) * ed.zoom, zy = ((quarter ? f.w : f.h) / ih) * ed.zoom; ctx.scale(zx * (ed.flip ? -1 : 1), zy); } // 4-corner result: exact bay rectangle
    else ctx.scale(k * (ed.flip ? -1 : 1), k);
    ctx.drawImage(im, -iw / 2, -ih / 2); ctx.restore();
  }
  // 4-corner perspective: map the user's quad onto a rectangle (homography, drawn as many small affine triangles).
  function homography(q) { // unit square -> quad q[0..3] (TL, TR, BR, BL)
    var x0 = q[0][0], y0 = q[0][1], x1 = q[1][0], y1 = q[1][1], x2 = q[2][0], y2 = q[2][1], x3 = q[3][0], y3 = q[3][1];
    var dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
    var g = 0, h = 0, den = dx1 * dy2 - dx2 * dy1;
    if (Math.abs(den) > 1e-9) { g = (sx * dy2 - dx2 * sy) / den; h = (dx1 * sy - sx * dy1) / den; }
    var a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
    return function (u, v) { var w = g * u + h * v + 1; return [(a * u + b * v + x0) / w, (d * u + e * v + y0) / w]; };
  }
  function warpQuad(im, q) {
    var len = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    var W = Math.round((len(q[0], q[1]) + len(q[3], q[2])) / 2), H = Math.round((len(q[0], q[3]) + len(q[1], q[2])) / 2);
    var k = Math.min(1, 2400 / Math.max(W, H)); W = Math.max(64, Math.round(W * k)); H = Math.max(64, Math.round(H * k));
    var out = document.createElement('canvas'); out.width = W; out.height = H;
    var ctx = out.getContext('2d'), map = homography(q), N = 24;
    function tri(s0, s1, s2, d0, d1, d2) {
      ctx.save(); ctx.beginPath();
      var cx = (d0[0] + d1[0] + d2[0]) / 3, cy = (d0[1] + d1[1] + d2[1]) / 3, grow = function (p) { var dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy) || 1; return [p[0] + dx / l * .7, p[1] + dy / l * .7]; };
      var a = grow(d0), b = grow(d1), c = grow(d2); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); ctx.clip();
      var den = (s0[0] * (s2[1] - s1[1]) - s1[0] * s2[1] + s2[0] * s1[1] + (s1[0] - s2[0]) * s0[1]); if (Math.abs(den) < 1e-9) { ctx.restore(); return; }
      var m11 = -(s0[1] * (d2[0] - d1[0]) - s1[1] * d2[0] + s2[1] * d1[0] + (s1[1] - s2[1]) * d0[0]) / den;
      var m12 = (s1[1] * d2[1] + s0[1] * (d1[1] - d2[1]) - s2[1] * d1[1] + (s2[1] - s1[1]) * d0[1]) / den;
      var m21 = (s0[0] * (d2[0] - d1[0]) - s1[0] * d2[0] + s2[0] * d1[0] + (s1[0] - s2[0]) * d0[0]) / den;
      var m22 = -(s1[0] * d2[1] + s0[0] * (d1[1] - d2[1]) - s2[0] * d1[1] + (s2[0] - s1[0]) * d0[1]) / den;
      var dx = (s0[0] * (s2[1] * d1[0] - s1[1] * d2[0]) + s0[1] * (s1[0] * d2[0] - s2[0] * d1[0]) + (s2[0] * s1[1] - s1[0] * s2[1]) * d0[0]) / den;
      var dy = (s0[0] * (s2[1] * d1[1] - s1[1] * d2[1]) + s0[1] * (s1[0] * d2[1] - s2[0] * d1[1]) + (s2[0] * s1[1] - s1[0] * s2[1]) * d0[1]) / den;
      ctx.transform(m11, m12, m21, m22, dx, dy); ctx.drawImage(im, 0, 0); ctx.restore();
    }
    for (var yi = 0; yi < N; yi++) for (var xi = 0; xi < N; xi++) {
      var u0 = xi / N, u1 = (xi + 1) / N, v0 = yi / N, v1 = (yi + 1) / N;
      var sA = map(u0, v0), sB = map(u1, v0), sC = map(u1, v1), sD = map(u0, v1);
      var dA = [u0 * W, v0 * H], dB = [u1 * W, v0 * H], dC = [u1 * W, v1 * H], dD = [u0 * W, v1 * H];
      tri(sA, sB, sC, dA, dB, dC); tri(sA, sC, sD, dA, dC, dD);
    }
    return out;
  }
  function buildEditor() {
    if (edRoot) edRoot.remove();
    var stage = el('canvas', { class: 'lcdStage', 'aria-label': 'Drag to move the photo, pinch or scroll to zoom' });
    var DEF = { fine: 0, zoom: 1, sx: 100, sy: 100, kv: 0, kh: 0, skx: 0, sky: 0, bright: 0, contrast: 0 };
    var range = function (min, max, step, key, label) {
      var val = el('output', { text: '' });
      var inp = el('input', { type: 'range', min: min, max: max, step: step, value: ed[key], 'aria-label': label });
      var upd = function () { val.textContent = key === 'fine' ? (ed.fine > 0 ? '+' : '') + (+ed.fine).toFixed(1) + '\u00b0' : key === 'zoom' ? (+ed.zoom).toFixed(2) + '\u00d7' : (key === 'sx' || key === 'sy') ? Math.round(ed[key]) + '%' : Math.round(ed[key]) + ''; };
      inp.addEventListener('input', function () { ed[key] = +inp.value; upd(); paint(); }); upd();
      var rs = el('button', { type: 'button', class: 'lcdTextBtn lcdRs', title: 'Reset ' + label, 'aria-label': 'Reset ' + label, text: '\u21ba', onclick: function (e) { e.preventDefault(); ed[key] = DEF[key]; inp.value = DEF[key]; upd(); paint(); } });
      return el('label', { class: 'lcdRange' }, el('span', { text: label }), inp, val, rs);
    };
    var cornersMode = ed.mode === 'corners';
    var fitSeg = el('div', { class: 'lcdSeg', role: 'group', 'aria-label': 'Fit' },
      el('button', { type: 'button', class: ed.fit === 'fill' ? 'on' : '', text: 'Fill bay', onclick: function () { ed.fit = 'fill'; buildEditor(); } }),
      el('button', { type: 'button', class: ed.fit === 'fit' ? 'on' : '', text: 'Whole photo', onclick: function () { ed.fit = 'fit'; ed.zoom = 1; buildEditor(); } }),
      el('button', { type: 'button', class: ed.fit === 'stretch' ? 'on' : '', text: 'Stretch to bay', onclick: function () { ed.fit = 'stretch'; ed.zoom = 1; ed.ox = ed.oy = 0; buildEditor(); } }));
    var tab = ed.tab || 'crop', panes = null;
    var tabSeg = el('div', { class: 'lcdSeg', role: 'group', 'aria-label': 'Edit tools' }, ['crop', 'shape', 'adjust'].map(function (t) {
      return el('button', { type: 'button', class: t === tab ? 'on' : '', text: t === 'crop' ? 'Crop' : t === 'shape' ? 'Shape' : 'Adjust', onclick: function () { ed.tab = t; buildEditor(); } }); }));
    var originalToggle = el('button', { type: 'button', class: 'lcdTextBtn' + (ed.showOrig ? ' on' : ''), text: ed.showOrig ? (cornersMode ? 'Show crop points' : 'Show edit') : 'Show uncropped original', 'aria-pressed': String(!!ed.showOrig), onclick: function (e) { ed.showOrig = !ed.showOrig; e.currentTarget.textContent = ed.showOrig ? (cornersMode ? 'Show crop points' : 'Show edit') : 'Show uncropped original'; e.currentTarget.classList.toggle('on', ed.showOrig); paint(); } });
    var adv = el('div', { class: 'lcdAdv lcdSizeRow' },
      range(-60, 60, 1, 'bright', 'Brightness'), range(-60, 60, 1, 'contrast', 'Contrast'),
      el('label', { class: 'lcdCheck' }, el('input', { type: 'checkbox', checked: ed.shelves, onchange: function (e) { ed.shelves = e.target.checked; } }), el('span', { text: 'Align painted shelf lines to the real shelves (drawn / AI images)' })));
    var primary = cornersMode
      ? btn('Preview on bay', 'check', function () { cornersPreview(); }, 'lcdPrimary')
      : btn('Preview on bay', 'check', function () { makeOutput().then(function (out) { var keep = ed; closeEditor(); startPreview(out, keep); }, function (e) { toast(e.message, 'err'); }); }, 'lcdPrimary');
    edRoot = el('div', { id: 'lcdEditor', class: 'lcdUi', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Adjust photo' },
      el('div', { class: 'lcdEdBox lcdGlass' },
        el('header', { class: 'lcdEdTop' },
          btn('Cancel', 'back', function () { if (cornersMode && ed._pre) { ed.mode = 'crop'; if (ed._pre) { ed.im = ed._pre; ed._pre = null; ed._gk = null; } buildEditor(); } else { var back = ed && (ed.copyingFrom || (ed.editing && ed.id)); closeEditor(); if (back) openCard(back); } }, 'lcdGhost'),
          el('div', { class: 'lcdEdTitle' }, el('b', { text: ed.copyingFrom ? 'Copy photo' : cornersMode ? (ed.editing ? 'Edit photo' : 'Place the corners') : ed.editing ? 'Edit photo' : 'Adjust photo' }), el('span', { class: 'lcdChip sm', text: ed.info.bayId || ed.id })),
          primary),
        el('div', { class: 'lcdStageWrap' }, stage),
        cornersMode ? el('div', { class: 'lcdEdTools' },
          el('p', { class: 'lcdCornerHint', text: 'Drag the four dots to the corners of the bay. Your crop points are saved with the uncropped original so you can keep editing later.' }),
          el('div', { class: 'lcdToolRow lcdBtnRow' },
            originalToggle,
            el('button', { type: 'button', class: 'lcdTextBtn', text: 'Reset dots', onclick: function () { ed.quad = null; ed.appliedQuad = null; ed._pv = null; ed.vz = 1; ed.vx = 0; ed.vy = 0; paint(); setTimeout(updPv, 0); } }),
            el('button', { type: 'button', class: 'lcdTextBtn', text: 'More tools', title: 'Crop, stretch, rotate, skew, brightness', onclick: function () { applyCorners(); } }))) :
        el('div', { class: 'lcdEdTools' },
          el('div', { class: 'lcdToolRow' }, el('button', { type: 'button', class: 'lcdTextBtn lcdCornersBtn', text: '\u25f3 Corners', title: 'Back to the four-corner tool', onclick: function () { var savedQuad = ed.appliedQuad && ed.appliedQuad.map(function (p) { return p.slice(); }); if (ed.orig) { ed._pre = ed.im; ed.im = ed.orig; ed._gk = null; } ed.quad = savedQuad; ed.showOrig = false; ed.mode = 'corners'; buildEditor(); } }), tabSeg,
            el('button', { type: 'button', class: 'lcdTextBtn', text: 'Reset to original', title: 'Undo every adjustment (the original photo is kept)', onclick: function () { Object.assign(ed, DEF, { rot: 0, ox: 0, oy: 0, flip: false, fit: 'fill' }); if (ed.orig) ed.im = ed.orig; ed.appliedQuad = null; ed.quad = null; ed.showOrig = false; ed._gk = null; buildEditor(); } }),
            originalToggle),
          el('div', { class: 'lcdEdPane', hidden: tab !== 'crop' },
            el('div', { class: 'lcdToolRow' }, fitSeg, range(.3, 5, .01, 'zoom', 'Zoom')),
            el('p', { class: 'lcdSmall lcdEdHint', text: 'Drag to move, pinch or scroll to zoom. The yellow frame is the bay \u2014 anything outside it is cropped.' })),
          el('div', { class: 'lcdEdPane', hidden: tab !== 'shape' },
            el('div', { class: 'lcdToolRow lcdBtnRow' },
              el('button', { type: 'button', class: 'lcdIconBtn', title: 'Rotate left 90\u00b0', 'aria-label': 'Rotate left', onclick: function () { ed.rot = (ed.rot + 270) % 360; paint(); } }, icon('rotl')),
              el('button', { type: 'button', class: 'lcdIconBtn', title: 'Rotate right 90\u00b0', 'aria-label': 'Rotate right', onclick: function () { ed.rot = (ed.rot + 90) % 360; paint(); } }, icon('rotr')),
              el('button', { type: 'button', class: 'lcdTextBtn', text: 'Flip', title: 'Mirror left-right', onclick: function () { ed.flip = !ed.flip; paint(); } })),
            el('div', { class: 'lcdSizeRow' },
              range(50, 200, 1, 'sx', 'Widen'), range(50, 200, 1, 'sy', 'Stretch'),
              range(-15, 15, .1, 'fine', 'Straighten'), range(-100, 100, 1, 'skx', 'Skew X'), range(-100, 100, 1, 'sky', 'Skew Y')),
            el('details', { class: 'lcdMoreTools' }, el('summary', { text: 'More' }),
              el('div', { class: 'lcdToolRow lcdBtnRow' },
                el('button', { type: 'button', class: 'lcdTextBtn', text: 'Fix perspective (4 corners)', onclick: function () { if (ed.orig) { ed._pre = ed.im; ed.im = ed.orig; ed._gk = null; } ed.mode = 'corners'; buildEditor(); } })),
              (ed.kv || ed.kh) ? el('div', { class: 'lcdSizeRow' }, range(-100, 100, 1, 'kv', 'Vertical'), range(-100, 100, 1, 'kh', 'Horizontal')) : null)),
          el('div', { class: 'lcdEdPane', hidden: tab !== 'adjust' }, adv))));
    edRoot.appendChild(el('div', { class: 'lcdRotHint', role: 'note' }, 'Turn your phone upright to edit'));
    document.body.appendChild(edRoot); window.LCD_MODAL.set('editor', true);
    try { if (isTouch && screen.orientation && screen.orientation.lock) screen.orientation.lock('portrait').catch(function () { }); } catch (x) { }
    var ctx = stage.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    function size() { var r = stage.getBoundingClientRect(); stage.width = Math.max(10, Math.round(r.width * dpr)); stage.height = Math.max(10, Math.round(r.height * dpr)); paint(); }
    function imgRect(W, H) {
      var iw = srcW(ed.im), ih = srcH(ed.im), pad = 24 * dpr, vz = Math.max(1, Math.min(8, ed.vz || 1));
      var k0 = Math.min((W - pad * 2) / iw, (H - pad * 2) / ih), k = k0 * vz;
      return { x: (W - iw * k) / 2 + (ed.vx || 0), y: (H - ih * k) / 2 + (ed.vy || 0), k: k, k0: k0 };
    }
    function clampViewPan() {
      var W = stage.width, H = stage.height, vz = Math.max(1, Math.min(8, ed.vz || 1));
      if (vz <= 1.001) { ed.vz = 1; ed.vx = 0; ed.vy = 0; return; }
      ed.vz = vz;
      var iw = srcW(ed.im), ih = srcH(ed.im), pad = 24 * dpr, margin = 48 * dpr;
      var k0 = Math.min((W - pad * 2) / iw, (H - pad * 2) / ih), k = k0 * vz;
      var baseX = (W - iw * k) / 2, baseY = (H - ih * k) / 2;
      ed.vx = Math.max(margin - baseX - iw * k, Math.min(W - margin - baseX, ed.vx || 0));
      ed.vy = Math.max(margin - baseY - ih * k, Math.min(H - margin - baseY, ed.vy || 0));
    }
    function setViewZoom(next, mx, my) {
      var W = stage.width, H = stage.height, old = Math.max(1, Math.min(8, ed.vz || 1));
      next = Math.max(1, Math.min(8, next));
      if (Math.abs(next - old) < 1e-4) return;
      if (mx == null || my == null) { mx = W / 2; my = H / 2; }
      var r = ed._r || imgRect(W, H), ix = (mx - r.x) / r.k, iy = (my - r.y) / r.k;
      ed.vz = next;
      if (next <= 1.001) { ed.vz = 1; ed.vx = 0; ed.vy = 0; paint(); return; }
      var iw = srcW(ed.im), ih = srcH(ed.im), pad = 24 * dpr;
      var k0 = Math.min((W - pad * 2) / iw, (H - pad * 2) / ih), k = k0 * next;
      ed.vx = mx - (W - iw * k) / 2 - ix * k;
      ed.vy = my - (H - ih * k) / 2 - iy * k;
      clampViewPan(); paint();
    }
    function paint() {
      var W = stage.width, H = stage.height;
      ctx.clearRect(0, 0, W, H);
      if (ed.showOrig) { var iw0 = srcW(ed.raw), ih0 = srcH(ed.raw), ko = Math.min((W - 48 * dpr) / iw0, (H - 48 * dpr) / ih0); ctx.drawImage(ed.raw, (W - iw0 * ko) / 2, (H - ih0 * ko) / 2, iw0 * ko, ih0 * ko); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(8 * dpr, 8 * dpr, 156 * dpr, 24 * dpr); ctx.fillStyle = '#fff'; ctx.font = (13 * dpr) + 'px sans-serif'; ctx.fillText('Uncropped original', 16 * dpr, 25 * dpr); return; }
      if (cornersMode) {
        var r = imgRect(W, H); ctx.drawImage(ed.im, r.x, r.y, srcW(ed.im) * r.k, srcH(ed.im) * r.k);
        if (!ed.quad) { var iw = srcW(ed.im), ih = srcH(ed.im), m = 0; ed.quad = [[iw * m, ih * m], [iw * (1 - m), ih * m], [iw * (1 - m), ih * (1 - m)], [iw * m, ih * (1 - m)]]; }
        var pts = ed.quad.map(function (p) { return [r.x + p[0] * r.k, r.y + p[1] * r.k]; });
        ctx.fillStyle = 'rgba(8,9,12,.55)'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.moveTo(pts[0][0], pts[0][1]); pts.slice(1).concat([pts[0]]).forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.fill('evenodd');
        ctx.strokeStyle = '#ffd200'; ctx.lineWidth = 2 * dpr; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); pts.slice(1).concat([pts[0]]).forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.stroke();
        pts.forEach(function (p, n) { ctx.beginPath(); ctx.arc(p[0], p[1], 22 * dpr, 0, 7); ctx.fillStyle = n === grab ? 'rgba(255,210,0,.45)' : 'rgba(255,210,0,.22)'; ctx.fill(); ctx.lineWidth = 2 * dpr; ctx.strokeStyle = '#ffd200'; ctx.stroke(); ctx.beginPath(); ctx.arc(p[0], p[1], 5 * dpr, 0, 7); ctx.fillStyle = '#111'; ctx.fill(); });
        ed._r = r;
        if (grab >= 0 && ed.quad[grab]) { // loupe: 2.5x around the active dot, offset so the cursor/thumb never covers it
          var LR = (isTouch ? 70 : 62) * dpr, Z = 2.5, cp = pts[grab], lx, ly, touch = ed._lpt !== 'mouse';
          lx = cp[0] + (touch ? -1 : 1) * (LR + 34 * dpr); ly = cp[1] - (LR + (touch ? 60 : 34) * dpr);
          if (ly - LR < 4 * dpr) ly = cp[1] + LR + (touch ? 60 : 34) * dpr;
          if (lx - LR < 4 * dpr) lx = cp[0] + LR + 34 * dpr; if (lx + LR > W - 4 * dpr) lx = cp[0] - LR - 34 * dpr;
          lx = Math.max(LR + 4 * dpr, Math.min(W - LR - 4 * dpr, lx)); ly = Math.max(LR + 4 * dpr, Math.min(H - LR - 4 * dpr, ly));
          var qp = ed.quad[grab], kz = r.k * Z;
          ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, LR, 0, 7); ctx.closePath(); ctx.fillStyle = '#0b0c0f'; ctx.fill(); ctx.clip();
          ctx.imageSmoothingQuality = 'high'; ctx.drawImage(ed.im, lx - qp[0] * kz, ly - qp[1] * kz, srcW(ed.im) * kz, srcH(ed.im) * kz);
          ctx.strokeStyle = 'rgba(255,210,0,.9)'; ctx.lineWidth = 1.5 * dpr; ctx.beginPath(); // the two quad edges meeting at this corner
          [ (grab + 1) % 4, (grab + 3) % 4 ].forEach(function (n) { var o = ed.quad[n]; ctx.moveTo(lx, ly); ctx.lineTo(lx + (o[0] - qp[0]) * kz, ly + (o[1] - qp[1]) * kz); }); ctx.stroke();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 1 * dpr; ctx.beginPath(); ctx.moveTo(lx - LR, ly); ctx.lineTo(lx - 6 * dpr, ly); ctx.moveTo(lx + 6 * dpr, ly); ctx.lineTo(lx + LR, ly); ctx.moveTo(lx, ly - LR); ctx.lineTo(lx, ly - 6 * dpr); ctx.moveTo(lx, ly + 6 * dpr); ctx.lineTo(lx, ly + LR); ctx.stroke();
          ctx.beginPath(); ctx.arc(lx, ly, 2.5 * dpr, 0, 7); ctx.fillStyle = '#ff3b30'; ctx.fill(); ctx.restore();
          ctx.beginPath(); ctx.arc(lx, ly, LR, 0, 7); ctx.lineWidth = 3 * dpr; ctx.strokeStyle = '#ffd200'; ctx.stroke();
        }
        if (ed._pv && grab < 0) { // live result inside the bay frame (low-res warp); drag to move so it never blocks a corner dot
          var bw = Math.min(W * .34, 230 * dpr), bh = bw / ed.aspect; if (bh > H * .34) { bh = H * .34; bw = bh * ed.aspect; }
          var defX = W - bw - 10 * dpr, defY = 10 * dpr;
          if (!ed._pvPos) ed._pvPos = { x: defX, y: defY };
          var bx = Math.max(4 * dpr, Math.min(W - bw - 4 * dpr, ed._pvPos.x));
          var by = Math.max(4 * dpr, Math.min(H - bh - 22 * dpr, ed._pvPos.y));
          ed._pvPos.x = bx; ed._pvPos.y = by; ed._pvBox = { x: bx - 4 * dpr, y: by - 4 * dpr, w: bw + 8 * dpr, h: bh + 22 * dpr };
          ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(ed._pvBox.x, ed._pvBox.y, ed._pvBox.w, ed._pvBox.h);
          ctx.drawImage(ed._pv, bx, by, bw, bh); ctx.strokeStyle = '#ffd200'; ctx.lineWidth = 2 * dpr; ctx.strokeRect(bx, by, bw, bh);
          ctx.fillStyle = '#fff'; ctx.font = (11 * dpr) + 'px sans-serif'; ctx.fillText('In the bay · drag', bx + 2 * dpr, by + bh + 13 * dpr);
        } else { ed._pvBox = null; }
        return;
      }
      var f = frameRect(W, H);
      ctx.save(); ctx.fillStyle = '#d9d8d2'; ctx.fillRect(f.x, f.y, f.w, f.h); ctx.restore();
      ctx.save(); ctx.filter = 'brightness(' + (100 + ed.bright) + '%) contrast(' + (100 + ed.contrast) + '%)'; drawPhoto(ctx, f); ctx.restore();
      ctx.fillStyle = 'rgba(8,9,12,.62)'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(f.x, f.y, f.w, f.h); ctx.fill('evenodd');
      ctx.strokeStyle = '#ffd200'; ctx.lineWidth = 2 * dpr; ctx.strokeRect(f.x, f.y, f.w, f.h);
      ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1;
      for (var g = 1; g < 3; g++) { ctx.beginPath(); ctx.moveTo(f.x + f.w * g / 3, f.y); ctx.lineTo(f.x + f.w * g / 3, f.y + f.h); ctx.moveTo(f.x, f.y + f.h * g / 3); ctx.lineTo(f.x + f.w, f.y + f.h * g / 3); ctx.stroke(); }
      ed._f = f;
      var zi = edRoot && edRoot.querySelector('input[aria-label="Zoom"]'); if (zi && Math.abs(+zi.value - ed.zoom) > .005) { zi.value = ed.zoom; if (zi.nextSibling) zi.nextSibling.textContent = (+ed.zoom).toFixed(2) + '\u00d7'; }
    }
    var paintNow = paint, raf = 0;
    paint = function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; if (ed && edRoot) paintNow(); }); };
    ed.paint = paint;
    var ptrs = new Map(), start = null, grab = -1;
    stage.addEventListener('pointerdown', function (e) {
      stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (ed.showOrig) { start = null; return; }
      if (cornersMode) { var b = stage.getBoundingClientRect(), x = (e.clientX - b.left) * dpr, y = (e.clientY - b.top) * dpr, r = ed._r || imgRect(stage.width, stage.height), best = 1e9; grab = -1; ed._dragPv = false;
        if (!ed.quad) paint();
        var box = ed._pvBox;
        if (box && x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) {
          ed._dragPv = true; ed._pvDrag0 = { x: x, y: y, px: (ed._pvPos && ed._pvPos.x) || box.x + 4 * dpr, py: (ed._pvPos && ed._pvPos.y) || box.y + 4 * dpr };
          stage.style.cursor = 'grabbing'; paint();
        } else {
          ed.quad.forEach(function (p, n) { var d = Math.hypot(r.x + p[0] * r.k - x, r.y + p[1] * r.k - y); if (d < best) { best = d; grab = n; } }); if (best > 90 * dpr) grab = -1; ed._lpt = e.pointerType; if (grab >= 0 && e.pointerType === 'mouse') stage.style.cursor = 'none'; else if (grab < 0 && (ed.vz || 1) > 1.001) stage.style.cursor = 'grabbing'; paint();
        }
      }
      start = snapshot();
    });
    stage.addEventListener('pointermove', function (e) {
      if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (cornersMode) {
        var arr = Array.from(ptrs.values()), b = stage.getBoundingClientRect();
        if (ed._dragPv && arr.length === 1) {
          var x = (arr[0][0] - b.left) * dpr, y = (arr[0][1] - b.top) * dpr, d0 = ed._pvDrag0;
          if (d0) { ed._pvPos = { x: d0.px + (x - d0.x), y: d0.py + (y - d0.y) }; paint(); }
          return;
        }
        if (arr.length >= 2 && start && start.n >= 2) {
          grab = -1; stage.style.cursor = '';
          var midX = ((arr[0][0] + arr[1][0]) / 2 - b.left) * dpr, midY = ((arr[0][1] + arr[1][1]) / 2 - b.top) * dpr;
          var next = Math.max(1, Math.min(8, start.vz * dist(arr) / start.dist)), ix = start.ix, iy = start.iy;
          ed.vz = next;
          if (next <= 1.001) { ed.vz = 1; ed.vx = 0; ed.vy = 0; paint(); return; }
          var W = stage.width, H = stage.height, iw = srcW(ed.im), ih = srcH(ed.im), pad = 24 * dpr;
          var k0 = Math.min((W - pad * 2) / iw, (H - pad * 2) / ih), k = k0 * next;
          ed.vx = midX - (W - iw * k) / 2 - ix * k; ed.vy = midY - (H - ih * k) / 2 - iy * k;
          clampViewPan(); paint(); return;
        }
        if (grab >= 0) {
          var r = ed._r; ed.quad[grab] = [Math.max(0, Math.min(srcW(ed.im), ((e.clientX - b.left) * dpr - r.x) / r.k)), Math.max(0, Math.min(srcH(ed.im), ((e.clientY - b.top) * dpr - r.y) / r.k))]; paint(); return;
        }
        if ((ed.vz || 1) > 1.001 && start && start.n === 1) {
          ed.vx = start.vx + (arr[0][0] - start.c[0]) * dpr; ed.vy = start.vy + (arr[0][1] - start.c[1]) * dpr; clampViewPan(); paint();
        }
        return;
      }
      var f = ed._f, arr = Array.from(ptrs.values());
      if (arr.length === 1 && start.n === 1) { ed.ox = start.ox + (arr[0][0] - start.c[0]) * dpr / f.w; ed.oy = start.oy + (arr[0][1] - start.c[1]) * dpr / f.w; }
      else if (arr.length >= 2 && start.n >= 2) { ed.zoom = Math.max(.3, Math.min(5, start.zoom * dist(arr) / start.dist)); }
      paint();
    });
    function end(e) { ptrs.delete(e.pointerId); start = snapshot(); if (cornersMode && ed._dragPv) { ed._dragPv = false; stage.style.cursor = ''; paint(); } else if (cornersMode && grab >= 0) { grab = -1; stage.style.cursor = ''; updPv(); paint(); } else if (cornersMode) stage.style.cursor = ''; }
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      if (cornersMode) {
        var b = stage.getBoundingClientRect();
        setViewZoom((ed.vz || 1) * Math.exp(-e.deltaY / 500), (e.clientX - b.left) * dpr, (e.clientY - b.top) * dpr);
        return;
      }
      ed.zoom = Math.max(.3, Math.min(5, ed.zoom * Math.exp(-e.deltaY / 500))); paint();
    }, { passive: false });
    function dist(a) { return Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) || 1; }
    function snapshot() {
      var arr = Array.from(ptrs.values()), s = { n: arr.length, c: arr[0] || [0, 0], c2: arr[1] || null, ox: ed.ox, oy: ed.oy, zoom: ed.zoom, vz: ed.vz || 1, vx: ed.vx || 0, vy: ed.vy || 0, dist: arr.length > 1 ? dist(arr) : 1, ix: 0, iy: 0 };
      if (cornersMode && arr.length) {
        var b = stage.getBoundingClientRect(), r = ed._r || imgRect(stage.width, stage.height), mx, my;
        if (arr.length >= 2) { mx = ((arr[0][0] + arr[1][0]) / 2 - b.left) * dpr; my = ((arr[0][1] + arr[1][1]) / 2 - b.top) * dpr; }
        else { mx = (arr[0][0] - b.left) * dpr; my = (arr[0][1] - b.top) * dpr; }
        s.ix = (mx - r.x) / r.k; s.iy = (my - r.y) / r.k;
      }
      return s;
    }
    function updPv() {
      if (!ed || ed.mode !== 'corners' || !ed.quad) return;
      try {
        var im0 = ed.im, iw = srcW(im0), ih = srcH(im0), k = Math.min(1, 520 / Math.max(iw, ih));
        if (!ed._lo || ed._loSrc !== im0) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(iw * k)); c.height = Math.max(1, Math.round(ih * k)); c.getContext('2d').drawImage(im0, 0, 0, c.width, c.height); ed._lo = c; ed._loSrc = im0; }
        ed._pv = warpQuad(ed._lo, ed.quad.map(function (p) { return [p[0] * k, p[1] * k]; }));
      } catch (x) { ed._pv = null; }
      paint();
    }
    function edRelayout() {
      try {
        var vv = window.visualViewport, box = edRoot && edRoot.querySelector('.lcdEdBox');
        if (box && isTouch) {
          var w = vv ? vv.width : window.innerWidth, h = vv ? vv.height : window.innerHeight;
          box.style.width = Math.round(w) + 'px';
          box.style.height = Math.round(h) + 'px';
        }
      } catch (x) { }
      size();
    }
    function edOrient() { edRelayout(); setTimeout(edRelayout, 120); setTimeout(edRelayout, 360); setTimeout(edRelayout, 800); }
    function edOffOrient() {
      removeEventListener('resize', onEdResize); removeEventListener('orientationchange', edOrient);
      if (window.visualViewport) { try { visualViewport.removeEventListener('resize', edOrient); visualViewport.removeEventListener('scroll', edOrient); } catch (x) { } }
    }
    removeEventListener('resize', onEdResize);
    onEdResize = function () { edOrient(); };
    addEventListener('resize', onEdResize); addEventListener('orientationchange', edOrient);
    if (window.visualViewport) { visualViewport.addEventListener('resize', edOrient); visualViewport.addEventListener('scroll', edOrient); }
    var _edRoot = edRoot;
    var mo = new MutationObserver(function () { if (_edRoot && !document.body.contains(_edRoot)) { edOffOrient(); mo.disconnect(); } });
    mo.observe(document.body, { childList: true });
    requestAnimationFrame(function () { edOrient(); if (cornersMode) setTimeout(updPv, 0); });
  }
  function applyCorners() {
    try { var w = warpQuad(ed.im, ed.quad); if (!ed.orig) ed.orig = ed.im; ed.appliedQuad = ed.quad.map(function (p) { return p.slice(); }); ed._pre = null; ed.im = w; ed._gk = null; Object.assign(ed, { mode: 'crop', quad: null, rot: 0, fine: 0, zoom: 1, ox: 0, oy: 0, fit: 'stretch' }); buildEditor(); }
    catch (e) { toast('Could not fix the perspective on this photo.', 'err'); }
  }
  // Default flow: four dots -> straight to the bay preview (warp maps exactly onto the bay rectangle). "Edit" returns to the dots.
  function quadIsBorder(q, im) { var iw = srcW(im), ih = srcH(im), t = .01; return !!q && [[0, 0], [iw, 0], [iw, ih], [0, ih]].every(function (c, k) { return Math.abs(q[k][0] - c[0]) <= iw * t && Math.abs(q[k][1] - c[1]) <= ih * t; }); }
  function cornersPreview() {
    if (!ed.quad || quadIsBorder(ed.quad, ed.im)) { // dots left on the photo border: nothing to straighten, so keep the whole photo, contained (letterboxed) in the bay - never stretched
      var savedFit = { fit: ed.fit, zoom: ed.zoom, ox: ed.ox, oy: ed.oy, appliedQuad: ed.appliedQuad };
      Object.assign(ed, { fit: 'fit', zoom: 1, ox: 0, oy: 0, appliedQuad: null });
      makeOutput().then(function (out) { var keep = ed; Object.assign(keep, { fit: savedFit.fit, zoom: savedFit.zoom, ox: savedFit.ox, oy: savedFit.oy }); closeEditor(); startPreview(out, keep); },
        function (e) { Object.assign(ed, savedFit); toast(e.message, 'err'); });
      return;
    }
    var w; try { w = warpQuad(ed.im, ed.quad); } catch (e) { toast('Could not map this photo. Move the dots and try again.', 'err'); return; }
    var raw = ed.im, keepQuad = ed.quad.map(function (p) { return p.slice(); });
    if (!ed.orig) ed.orig = raw; ed.appliedQuad = keepQuad; ed.im = w; ed._gk = null;
    var GEO = { fit: 'stretch', zoom: 1, ox: 0, oy: 0, sx: 100, sy: 100, rot: 0, fine: 0, skx: 0, sky: 0, kv: 0, kh: 0, flip: false }, saved = {}; Object.keys(GEO).forEach(function (k) { saved[k] = ed[k]; });
    // Canonical four-dot output = the warped quad stretched exactly onto the bay rectangle, same as the In-the-bay preview. Leftover zoom/pan/stretch/rotate/skew from an older saved edit used to be applied on top and cropped the published photo.
    Object.assign(ed, GEO);
    makeOutput().then(function (out) { if (window.LCD_DEBUG_PHOTO) console.log('[lcd photo] export', out.width + 'x' + out.height, 'aspect', ed.aspect, 'warp', srcW(w) + 'x' + srcH(w), 'quad', keepQuad); ed.im = ed.orig; ed.quad = keepQuad; ed._gk = null; var keep = ed; closeEditor(); startPreview(out, keep); },
      function (e) { ed.im = ed.orig; ed.quad = keepQuad; Object.assign(ed, saved); toast(e.message, 'err'); });
  }
  function adjustPixels(ctx, W, H) {
    if (!ed.bright && !ed.contrast) return;
    var img = ctx.getImageData(0, 0, W, H), p = img.data, b = ed.bright / 100, c = 1 + ed.contrast / 100;
    for (var i = 0; i < p.length; i += 4) for (var j = 0; j < 3; j++) { var v = p[i + j] / 255 * (1 + b); v = (v - .5) * c + .5; p[i + j] = v < 0 ? 0 : v > 1 ? 255 : v * 255; }
    ctx.putImageData(img, 0, 0);
  }
  function toBlob(canvas, type, q) { return new Promise(function (r) { canvas.toBlob(r, type, q); }); }
  // Output: exactly the bay's aspect ratio (no stretching in 3D), long side 1600 px. Stays well under the 4.5 MB serverless body limit.
  function makeOutput() {
    var long = 1600, W, H;
    if (ed.aspect >= 1) { W = long; H = Math.round(long / ed.aspect); } else { H = long; W = Math.round(long * ed.aspect); }
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var ctx = c.getContext('2d'); ctx.fillStyle = '#d9d8d2'; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingQuality = 'high'; drawPhoto(ctx, { x: 0, y: 0, w: W, h: H, cx: W / 2, cy: H / 2 }, true);
    adjustPixels(ctx, W, H);
    // A four-corner / stretch-to-bay result is already the exact bay: never shelf-remap it (that re-maps rows and can push the top of the photo off the panel).
    var rails = ed.shelves && !ed.appliedQuad && ed.fit !== 'stretch' && BI().detectRails ? BI().detectRails(c) : null;
    var tryType = function (type, q) { return toBlob(c, type, q).then(function (b) { return b && b.type === type ? b : null; }); };
    return tryType('image/webp', .86).then(function (b) { return b || tryType('image/jpeg', .88); }).then(function (b) {
      if (!b) throw new Error('Could not prepare the photo.');
      var edit = { rot: ed.rot, fine: ed.fine, zoom: ed.zoom, ox: ed.ox, oy: ed.oy, sx: ed.sx, sy: ed.sy, kv: ed.kv || 0, kh: ed.kh || 0, skx: ed.skx || 0, sky: ed.sky || 0, bright: ed.bright, contrast: ed.contrast, flip: !!ed.flip, fit: ed.fit, shelves: !!ed.shelves, ow: srcW(ed.raw), oh: srcH(ed.raw) };
      if (ed.appliedQuad) edit.quad = ed.appliedQuad;
      var res = { id: ed.id, info: ed.info, blob: b, width: W, height: H, fit: rails && rails.length >= 2 ? 'shelves' : 'cover', rails: rails && rails.length >= 2 ? rails : undefined, edit: edit, originalFrom: ed.origFrom, copyingFrom: ed.copyingFrom || null };
      if (ed.origFrom) return res;
      if (LOCAL && ed.localOriginal) { res.original = ed.localOriginal; res.keepOriginal = true; return res; }
      // Untouched original, capped so original + edit stay under the 4.5 MB serverless body limit.
      return originalBlob(ed.raw, b.size).then(function (o) {
        if (!o) throw new Error('Could not keep the uncropped original. Nothing was saved; try a smaller image.');
        res.original = LOCAL ? o.blob : o; res.keepOriginal = true;
        if (o.scaled) { edit.ow = o.w; edit.oh = o.h; if (edit.quad) { var fx = o.w / srcW(ed.raw), fy = o.h / srcH(ed.raw); edit.quad = edit.quad.map(function (p) { return [p[0] * fx, p[1] * fy]; }); } }
        return res;
      });
    });
  }

  function originalBlob(im, editBytes) {
    var tries = [[2400, .9], [2048, .85], [1600, .8], [1200, .75]], iw = srcW(im), ih = srcH(im);
    function step(i) {
      if (i >= tries.length) return Promise.resolve(null);
      var k = Math.min(1, tries[i][0] / Math.max(iw, ih)), c = document.createElement('canvas'); c.width = Math.max(64, Math.round(iw * k)); c.height = Math.max(64, Math.round(ih * k));
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      return toBlob(c, 'image/webp', tries[i][1]).then(function (b) { if (!b || b.type !== 'image/webp') return toBlob(c, 'image/jpeg', tries[i][1]); return b; })
        .then(function (b) { if (b && b.size + editBytes < 4.2 * 1024 * 1024) return { blob: b, w: c.width, h: c.height, scaled: c.width !== iw || c.height !== ih }; return step(i + 1); });
    }
    return step(0);
  }
  // ---------- preview + publish ----------
  var pv = null;
  function startPreview(out, keep) {
    var url = URL.createObjectURL(out.blob), i = out.info;
    S.previewing = out.id; S.selected = out.id;
    if (card) { card.remove(); card = null; }
    BI().previewStart(out.id, { url: url, fit: out.fit, rails: out.rails, preview: true });
    BI().highlight(null);
    if (window.STORE3D && STORE3D.teleport) { var pose = BI().framePose ? BI().framePose(out.id) : null; if (pose) STORE3D.teleport(pose.x, pose.y, pose.yaw, pose.pitch || 0); else STORE3D.teleport(i.approachX, i.approachY, i.viewYaw, 0); }
    var note = el('input', { class: 'lcdInput', maxlength: 200, placeholder: 'Add a note (optional)', 'aria-label': 'Note' });
    var pub = btn(out.copyingFrom ? (LOCAL ? 'Save copy' : 'Publish copy') : LOCAL ? 'Save' : 'Publish', 'check', null, 'lcdPrimary');
    function finish(published) {
      S.previewing = null; if (pv) pv.remove(); pv = null;
      window.LCD_MODAL.set('preview', false);
      if (!published) BI().previewEnd(out.id);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    }
    pub.onclick = function () { pub.disabled = true; publish(out, note.value).then(function (ok) { if (ok) { finish(true); openCard(out.id); } else pub.disabled = false; }); };
    pv = el('section', { id: 'lcdPreview', class: 'lcdUi lcdGlass', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Preview' },
      el('img', { src: url, alt: 'Your photo' }),
      el('div', { class: 'lcdPvText' }, el('b', { text: 'Preview on ' + (i.bayId || out.id) }), el('span', { class: 'lcdSmall', text: out.copyingFrom ? 'Copy from ' + out.copyingFrom + '. The destination’s previous photo stays in History.' : LOCAL ? 'Saved only in this browser (local dev).' : 'Only you can see this until you publish.' }), LOCAL ? null : note),
      el('div', { class: 'lcdPvBtns' },
        btn('Edit', 'back', function () { finish(false); ed = keep; buildEditor(); }, 'lcdGhost'),
        btn('Cancel', 'x', function () { finish(false); openCard(out.id); }, 'lcdGhost'),
        pub));
    pv.cancelPreview = function () { finish(false); };
    document.body.appendChild(pv);
    window.LCD_MODAL.set('preview', true);
  }
  function publish(out, note, opts) {
    if (LOCAL) {
      return BI().saveLocal(out.id, out.blob, { fit: out.fit, rails: out.rails, note: note, original: out.original, edit: out.edit }).then(function () { if (!(opts && opts.bulk)) toast('Saved in this browser.', 'ok'); return true; }, function (e) { if (opts && opts.bulk) out.bulkFailure = { kind: 'local', message: e.message || 'Could not save in this browser.' }; else toast(e.message || 'Could not save.', 'err'); return false; });
    }
    var meta = JSON.stringify({ fit: out.fit, rails: out.rails, note: note || '', edit: out.edit || undefined, originalFrom: out.originalFrom || undefined });
    var body = out.original ? new Blob([out.original.blob, out.blob]) : out.blob, extra = out.original ? { 'X-LCD-Orig-Bytes': String(out.original.blob.size) } : {};
    if (!(opts && opts.bulk)) toast('Uploading\u2026', '', 30000);
    return fetch('/api/bays/' + encodeURIComponent(out.id) + '/versions', { method: 'POST', credentials: 'same-origin', body: body,
      headers: Object.assign(extra, { 'Content-Type': out.blob.type, 'X-LCD-CSRF': S.csrf, 'X-LCD-Base-Rev': String(S.revs[out.id] || 0), 'X-LCD-Meta': btoa(unescape(encodeURIComponent(meta))) }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { r: r, d: d }; }); })
      .then(function (x) {
        if (x.r.status === 201) {
          S.revs[out.id] = x.d.rev; S.current[out.id] = Object.assign({ shared: true }, x.d.version); S.cursor = Math.max(S.cursor, x.d.cursor - 1);
          BI().previewEnd(out.id); BI().applyShared(out.id, S.current[out.id]); if (!(opts && opts.bulk)) toast('Published. Everyone can see it.', 'ok'); return true;
        }
        if (x.r.status === 409) {
          var latest = x.d.latest || {}, who = latest.current ? latest.current.uploadedBy : 'someone';
          if (opts && opts.bulk) {
            out.bulkFailure = { kind: 'conflict', message: x.d.error || 'This bay changed while the photo was being prepared.', rev: latest.rev || 0, latest: latest.current || null };
            S.revs[out.id] = latest.rev || 0; S.current[out.id] = latest.current || null; BI().applyShared(out.id, latest.current || null); return false;
          }
          if (opts && opts.quickPhoto) {
            out.quickConflict = true; S.revs[out.id] = latest.rev || 0; S.current[out.id] = latest.current || null;
            return false;
          }
          if (confirm('While you were editing, ' + who + ' updated this bay. Replace it with your photo? (Theirs stays in history.)')) { S.revs[out.id] = latest.rev || 0; return publish(out, note); }
          S.revs[out.id] = latest.rev || 0; S.current[out.id] = latest.current || null; toast('Kept their photo. Yours was not published.', 'err'); return false;
        }
        if (x.r.status === 413 && out.original && out.keepOriginal) { if (opts && opts.bulk) out.bulkFailure = { kind: 'large', message: 'This photo and its saved original are too large to publish together.' }; else toast('The photo and its original are too large to upload together. No photo was published; try a smaller photo.', 'err', 6000); return false; }
        if (x.r.status === 413 && out.original) { out.original = null; if (!(opts && opts.bulk)) toast('Photo too large with the original attached; publishing just the edited photo\u2026', '', 4000); return publish(out, note, opts); }
        if (x.r.status === 401 || x.r.status === 403) { if (opts && opts.bulk) out.bulkFailure = { kind: 'permission', message: x.d.error || 'This photo cannot be published right now.' }; handleAuthError({ status: x.r.status }); return false; }
        if (opts && opts.bulk) out.bulkFailure = { kind: x.r.status === 429 ? 'rate' : x.r.status >= 500 ? 'server' : 'upload', message: x.d.error || 'Upload failed. Check your connection and try again.' };
        else toast(x.d.error || 'Upload failed. Check your connection and try again.', 'err', 5000); return false;
      }, function () { if (out.original && out.keepOriginal) { if (opts && opts.bulk) out.bulkFailure = { kind: 'network', message: 'Upload failed. The original photo is still ready to retry.' }; else toast('Upload failed. The original photo is still ready to retry.', 'err', 5000); return false; } if (out.original) { out.original = null; return publish(out, note, opts); } if (opts && opts.bulk) out.bulkFailure = { kind: 'network', message: 'Upload failed. Check your connection and try again.' }; else toast('Upload failed. Check your connection and try again.', 'err', 5000); return false; });
  }

  // ---------- private photo drop box ----------
  function localPhotoInboxRender() {
    if (!localPhotoInboxUi) return;
    var list = localPhotoInboxUi.list; list.replaceChildren();
    localPhotoInboxItems.forEach(function (item) {
      var preview = el('img', { class: 'lcdInboxThumb', src: item.url, alt: 'Local preview of ' + item.name });
      var size = (item.size || (item.file && item.file.size) || 0) < 1024 * 1024 ? (((item.size || (item.file && item.file.size) || 0) / 1024).toFixed(1) + ' KB') : (((item.size || (item.file && item.file.size) || 0) / (1024 * 1024)).toFixed(1) + ' MB');
      var status = item.status === 'uploading' ? 'Saving to this computer…' : item.status === 'error' ? (item.error || 'Local save failed.') : 'Saved in the local photo inbox';
      var remove = item.status === 'stored' ? btn('Archive photo', 'trash', function () { localPhotoInboxArchive(item); }, 'lcdGhost lcdSm') : item.status === 'error' ? btn('Retry local save', 'refresh', function () { localPhotoInboxUpload(item); }, 'lcdGhost lcdSm') : null;
      var details = el('div', { class: 'lcdInboxCardBody' }, el('b', { class: 'lcdInboxFileName', text: item.name }), el('span', { class: 'lcdSmall', text: size }), el('span', { class: 'lcdSmall', text: status }), remove);
      list.appendChild(el('article', { class: 'lcdInboxCard' }, preview, details));
    });
    localPhotoInboxUi.summary.textContent = localPhotoInboxItems.length ? localPhotoInboxItems.length + ' general store photo' + (localPhotoInboxItems.length === 1 ? '' : 's') + ' in this local inbox.' : 'No photos saved yet.';
    localPhotoInboxUi.clear.disabled = !localPhotoInboxItems.length || localPhotoInboxItems.some(function (item) { return item.status === 'uploading'; });
  }
  function localPhotoInboxLoad() {
    if (!localPhotoInboxUi) return Promise.resolve();
    localPhotoInboxUi.status.textContent = 'Checking this computer’s local photo inbox…';
    return fetch('/__world/photo-inbox', { headers: { 'X-LCD-Local-Mirror': window.LCD_LOCAL_MIRROR_TOKEN || '' }, cache: 'no-store' }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !Array.isArray(j.photos)) throw new Error(j.error || 'Could not read the local photo inbox (HTTP ' + r.status + ').');
        localPhotoInboxItems = j.photos.map(function (photo) { return { id: photo.id, name: photo.name, note: photo.note, mime: photo.mime, size: photo.size, uploadedAt: photo.uploadedAt, url: photo.url, status: 'stored', file: null }; });
        localPhotoInboxUi.status.textContent = 'Saved to this computer only. These general photos are not assigned to bays or sent to Vercel.';
        localPhotoInboxRender();
      });
    }).catch(function (err) { if (localPhotoInboxUi) localPhotoInboxUi.status.textContent = 'Local inbox could not be loaded: ' + err.message; });
  }
  function localPhotoInboxUpload(item) {
    if (!item || !item.file || item.status === 'uploading') return Promise.resolve(false);
    item.status = 'uploading'; item.error = ''; localPhotoInboxRender();
    var headers = { 'X-LCD-Local-Mirror': window.LCD_LOCAL_MIRROR_TOKEN || '', 'X-LCD-Photo-Name': encodeURIComponent(item.file.name || item.name || 'Photo'), 'Content-Type': item.file.type || 'application/octet-stream' };
    return fetch('/__world/photo-inbox', { method: 'POST', headers: headers, body: item.file }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.ok || !j.photo) throw new Error(j.error || 'Local save failed (HTTP ' + r.status + ').');
        URL.revokeObjectURL(item.url);
        Object.assign(item, j.photo, { status: 'stored', file: null });
        if (localPhotoInboxUi) localPhotoInboxUi.status.textContent = 'Saved “' + item.name + '” to this computer’s general photo inbox.';
        localPhotoInboxRender(); return true;
      });
    }).catch(function (err) { item.status = 'error'; item.error = err.message; if (localPhotoInboxUi) localPhotoInboxUi.status.textContent = 'Could not save “' + item.name + '” locally: ' + err.message; localPhotoInboxRender(); return false; });
  }
  function localPhotoInboxArchive(item) {
    if (!item) return Promise.resolve(false);
    return fetch('/__world/photo-inbox/' + encodeURIComponent(item.id), { method: 'DELETE', headers: { 'X-LCD-Local-Mirror': window.LCD_LOCAL_MIRROR_TOKEN || '' }, cache: 'no-store' }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.ok) throw new Error(j.error || 'Could not archive this local photo.');
        localPhotoInboxItems = localPhotoInboxItems.filter(function (entry) { return entry !== item; });
        if (localPhotoInboxUi) localPhotoInboxUi.status.textContent = 'Photo archived locally. It can be recovered from the local inbox archive.';
        localPhotoInboxRender(); return true;
      });
    }).catch(function (err) { if (localPhotoInboxUi) localPhotoInboxUi.status.textContent = err.message; return false; });
  }
  function localPhotoInboxClear() {
    return Promise.all(localPhotoInboxItems.slice().map(function (item) { return item.status === 'stored' ? localPhotoInboxArchive(item) : Promise.resolve().then(function () {
      if (item.url && item.file) URL.revokeObjectURL(item.url);
      localPhotoInboxItems = localPhotoInboxItems.filter(function (entry) { return entry !== item; });
    }); })).then(function () { localPhotoInboxRender(); });
  }
  function localPhotoInboxAddFiles(files) {
    var added = 0, skipped = 0;
    Array.prototype.forEach.call(files || [], function (file) {
      if (!file || !/^image\//i.test(file.type || '') || file.size > 40 * 1024 * 1024) { skipped++; return; }
      var item = { id: 'local-photo-' + localPhotoInboxNextId++, file: file, name: file.name || 'Photo', size: file.size, url: URL.createObjectURL(file), status: 'uploading' };
      localPhotoInboxItems.unshift(item); added++; localPhotoInboxUpload(item);
    });
    if (localPhotoInboxUi && skipped) localPhotoInboxUi.status.textContent = (added ? added + ' photo' + (added === 1 ? '' : 's') + ' being saved locally. ' : '') + skipped + ' file' + (skipped === 1 ? ' was' : 's were') + ' skipped; choose image files up to 40 MB each.';
    localPhotoInboxRender();
  }
  function closeLocalPhotoInbox() {
    if (localPhotoInboxBoard) localPhotoInboxBoard.remove();
    localPhotoInboxBoard = null; localPhotoInboxUi = null;
    window.LCD_MODAL.set('photoInbox', false);
  }
  function openLocalPhotoInbox() {
    if (localPhotoInboxBoard) return;
    var chooser = el('input', { type: 'file', accept: 'image/*', multiple: true, class: 'lcdHiddenInput', 'aria-label': 'Choose general store photos' });
    chooser.addEventListener('change', function () { localPhotoInboxAddFiles(Array.prototype.slice.call(chooser.files || [])); chooser.value = ''; });
    var choose = btn('Add general photos', 'upload', function () { chooser.click(); }, 'lcdPrimary');
    var drop = el('div', { class: 'lcdInboxDrop' }, icon('image'), el('b', { text: 'Add photos for general store review.' }),
      el('span', { text: 'Products, fixtures, signs, aisles, and other store details are welcome. These photos are not assigned to a bay; you can decide where they belong later.' }), choose, chooser);
    drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('isDragging'); });
    drop.addEventListener('dragleave', function () { drop.classList.remove('isDragging'); });
    drop.addEventListener('drop', function (e) { e.preventDefault(); drop.classList.remove('isDragging'); localPhotoInboxAddFiles(Array.prototype.slice.call(e.dataTransfer && e.dataTransfer.files || [])); });
    var summary = el('p', { class: 'lcdSmall lcdInboxSummary', role: 'status', 'aria-live': 'polite' });
    var status = el('p', { class: 'lcdSmall lcdInboxLoadStatus', role: 'status', 'aria-live': 'polite', text: 'Saved photos stay on this computer, remain separate from bay photos, and are not sent to Vercel.' });
    var list = el('div', { class: 'lcdInboxList', 'aria-label': 'Saved general store photos' });
    var clear = btn('Archive all local photos', 'trash', function () { localPhotoInboxClear(); }, 'lcdGhost lcdSm');
    localPhotoInboxBoard = el('section', { id: 'lcdPhotoInbox', class: 'lcdUi', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'General store photo drop box' },
      el('header', { class: 'lcdInboxHead' }, el('div', null, el('span', { class: 'lcdInboxEyebrow', text: 'LOCAL PREVIEW · GENERAL STORE INTAKE' }), el('h2', { text: 'Photo Drop Box' }), el('p', { class: 'lcdSmall', text: 'Collect general store photos here. Bay assignment is optional and can happen later.' })),
        btn('Done', 'x', closeLocalPhotoInbox, 'lcdGhost lcdSm')),
      el('div', { class: 'lcdInboxBody' }, drop, summary, status, el('div', { class: 'lcdInboxControls' }, clear), list));
    localPhotoInboxUi = { summary: summary, status: status, list: list, clear: clear };
    document.body.appendChild(localPhotoInboxBoard); window.LCD_MODAL.set('photoInbox', true); localPhotoInboxLoad();
  }
  function openPhotoInbox() {
    if (LOCAL) { openLocalPhotoInbox(); return; }
    if (photoInboxBoard) return;
    photoInboxVisible = 60;
    buildPhotoInboxBoard();
    document.body.appendChild(photoInboxBoard);
    window.LCD_MODAL.set('photoInbox', true);
    photoInboxLoad();
    photoInboxPoll = setInterval(function () { if (photoInboxBoard) photoInboxLoad(true); }, 30000);
    photoInboxPaintQueue();
  }
  function closePhotoInbox() {
    if (photoInboxBoard) photoInboxBoard.remove();
    photoInboxBoard = null; photoInboxUi = null;
    if (photoInboxPoll) clearInterval(photoInboxPoll); photoInboxPoll = null;
    window.LCD_MODAL.set('photoInbox', false);
  }
  function buildPhotoInboxBoard() {
    var chooser = el('input', { type: 'file', accept: 'image/*', multiple: true, class: 'lcdHiddenInput', 'aria-label': 'Choose photos to add to the drop box' });
    chooser.addEventListener('change', function () { var files = Array.prototype.slice.call(chooser.files || []); chooser.value = ''; photoInboxAddFiles(files); });
    var choose = btn('Add a batch of photos', 'upload', function () { chooser.click(); }, 'lcdPrimary');
    var pause = btn('Pause uploads', 'x', function () { photoInboxPaused = !photoInboxPaused; if (!photoInboxPaused) photoInboxRunQueue(); photoInboxPaintQueue(); }, 'lcdGhost lcdSm');
    var queueStatus = el('p', { class: 'lcdSmall lcdInboxQueueStatus', role: 'status', 'aria-live': 'polite' });
    var queueErrors = el('div', { class: 'lcdInboxQueueErrors' });
    var queue = el('section', { class: 'lcdInboxQueue', 'aria-label': 'Upload progress' }, queueStatus, pause, queueErrors);
    var search = el('input', { class: 'lcdInput', type: 'search', placeholder: 'Find a filename, note, or bay', 'aria-label': 'Search photo drop box' });
    var filter = el('select', { class: 'lcdInput', 'aria-label': 'Filter photos' },
      el('option', { value: 'pending', text: 'Needs a bay' }), el('option', { value: 'all', text: 'All photos' }), el('option', { value: 'assigned', text: 'Sorted into bays' }));
    var sort = btn('Newest first', 'history', function () { photoInboxSort = photoInboxSort === 'newest' ? 'oldest' : 'newest'; sort.querySelector('span').textContent = photoInboxSort === 'newest' ? 'Newest first' : 'Oldest first'; photoInboxVisible = 60; renderPhotoInboxList(); }, 'lcdGhost lcdSm');
    var summary = el('p', { class: 'lcdSmall lcdInboxSummary', role: 'status', 'aria-live': 'polite' });
    var status = el('p', { class: 'lcdSmall lcdInboxLoadStatus', role: 'status', 'aria-live': 'polite' });
    var list = el('div', { class: 'lcdInboxList', 'aria-label': 'Stored photos' });
    var more = btn('Show more photos', 'grid', function () { photoInboxVisible += 60; renderPhotoInboxList(); }, 'lcdGhost lcdWide');
    search.addEventListener('input', function () { photoInboxVisible = 60; renderPhotoInboxList(); });
    filter.addEventListener('change', function () { photoInboxVisible = 60; renderPhotoInboxList(); });
    var drop = el('div', { class: 'lcdInboxDrop' }, icon('image'), el('b', { text: 'Drop a stack. We’ll keep the pictures; you pick the bays later.' }),
      el('span', { text: 'Select hundreds at once if you need to. Each photo uploads separately, so one stubborn file won’t hold the rest hostage.' }), choose, chooser);
    drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('isDragging'); });
    drop.addEventListener('dragleave', function () { drop.classList.remove('isDragging'); });
    drop.addEventListener('drop', function (e) { e.preventDefault(); drop.classList.remove('isDragging'); photoInboxAddFiles(Array.prototype.slice.call(e.dataTransfer && e.dataTransfer.files || [])); });
    photoInboxBoard = el('section', { id: 'lcdPhotoInbox', class: 'lcdUi', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Photo drop box' },
      el('header', { class: 'lcdInboxHead' }, el('div', null, el('span', { class: 'lcdInboxEyebrow', text: 'FORMER TIME-DELAY SAFE · STAFF INTAKE' }), el('h2', { text: 'Photo Drop Box' }), el('p', { class: 'lcdSmall', text: 'Private storage, sorted by capture date and time. Add a note now or later.' })),
        btn('Done', 'x', closePhotoInbox, 'lcdGhost lcdSm')),
      el('div', { class: 'lcdInboxBody' }, drop, queue,
        el('div', { class: 'lcdInboxControls' }, filter, search, sort), summary, status, list, more));
    photoInboxUi = { chooser: chooser, queueStatus: queueStatus, queueErrors: queueErrors, pause: pause, search: search, filter: filter, sort: sort, summary: summary, status: status, list: list, more: more };
  }
  function photoInboxLoad(quiet) {
    if (!photoInboxBoard) return Promise.resolve();
    if (photoInboxUi && !quiet) photoInboxUi.status.textContent = 'Checking the drop box…';
    return api('/api/photo-inbox').then(function (data) {
      if (!photoInboxBoard) return;
      photoInboxItems = data.items || []; S.cursor = Math.max(S.cursor, data.cursor || 0);
      if (photoInboxUi) photoInboxUi.status.textContent = '';
      renderPhotoInboxList();
    }, function (e) { if (photoInboxUi && photoInboxBoard) photoInboxUi.status.textContent = e.message || 'Could not load the drop box. Try again.'; });
  }
  function photoInboxStamp(item) { var t = Number(item.capturedAt) || Number(item.uploadedAt); return Number.isFinite(t) && t > 0 ? t : Date.now(); }
  function photoInboxDate(item) { try { return new Date(photoInboxStamp(item)).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return 'Time unavailable'; } }
  function renderPhotoInboxList() {
    if (!photoInboxUi || !photoInboxBoard) return;
    var q = photoInboxUi.search.value.trim().toLocaleLowerCase(), mode = photoInboxUi.filter.value;
    var items = photoInboxItems.filter(function (item) {
      if (mode === 'pending' && item.status === 'assigned') return false;
      if (mode === 'assigned' && item.status !== 'assigned') return false;
      return !q || (item.filename + ' ' + item.note + ' ' + (item.assignedBayId || '') + ' ' + (item.uploadedBy || '')).toLocaleLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { var diff = photoInboxStamp(b) - photoInboxStamp(a); return photoInboxSort === 'newest' ? diff : -diff; });
    var pending = photoInboxItems.filter(function (item) { return item.status !== 'assigned'; }).length;
    photoInboxUi.summary.textContent = pending + ' need a bay · ' + (photoInboxItems.length - pending) + ' sorted · ' + photoInboxItems.length + ' total. Camera time is used when available; otherwise the file date is shown.';
    photoInboxUi.list.textContent = '';
    var visible = items.slice(0, photoInboxVisible), priorDay = '';
    visible.forEach(function (item) {
      var stamp = photoInboxStamp(item), day = new Date(stamp).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      if (day !== priorDay) { photoInboxUi.list.appendChild(el('h3', { class: 'lcdInboxDay', text: day })); priorDay = day; }
      var img = el('img', { class: 'lcdInboxThumb', src: item.url, alt: '', loading: 'lazy', decoding: 'async' });
      var fileName = el('b', { class: 'lcdInboxFileName', text: item.filename || 'Photo' });
      var source = item.captureSource === 'exif' ? 'Camera time' : item.captureSource === 'file' ? 'File time' : 'Upload time';
      var time = el('span', { class: 'lcdInboxTime', text: source + ' · ' + photoInboxDate(item) });
      var state = el('span', { class: 'lcdInboxState' + (item.status === 'assigned' ? ' isSorted' : ''), text: item.status === 'assigned' ? 'Sorted to ' + item.assignedBayId : 'Needs a bay' });
      var note = el('textarea', { class: 'lcdInput lcdInboxNoteInput', maxlength: '200', placeholder: 'Optional note', 'aria-label': 'Optional note for ' + (item.filename || 'photo') }); note.value = item.note || '';
      var noteSave = btn('Save note', 'check', function () {
        noteSave.disabled = true;
        api('/api/photo-inbox/' + encodeURIComponent(item.id), { method: 'PATCH', json: { note: note.value } }).then(function (result) {
          item.note = result.item.note; toast('Note saved.', 'ok'); renderPhotoInboxList();
        }, function (e) { toast(e.message, 'err'); noteSave.disabled = false; });
      }, 'lcdGhost lcdSm');
      var noteBlock = el('details', { class: 'lcdInboxNoteBlock' }, el('summary', { text: item.note ? 'Edit note' : 'Add a note (optional)' }), el('div', { class: 'lcdInboxNoteEdit' }, note, noteSave));
      var action = item.status === 'assigned'
        ? btn('Open bay', 'go', function () { closePhotoInbox(); openCard(item.assignedBayId); }, 'lcdGhost lcdSm')
        : btn('Sort into a bay', 'target', function () { startPhotoInboxAssignment(item.id); }, 'lcdPrimary lcdSm');
      var remove = item.status === 'assigned' ? null : btn('Remove', 'trash', function () {
        if (!confirm('Remove ' + (item.filename || 'this photo') + ' from the drop box?')) return;
        remove.disabled = true;
        api('/api/photo-inbox/' + encodeURIComponent(item.id), { method: 'DELETE' }).then(function () { photoInboxItems = photoInboxItems.filter(function (x) { return x.id !== item.id; }); renderPhotoInboxList(); }, function (e) { toast(e.message, 'err'); remove.disabled = false; });
      }, 'lcdGhost lcdSm lcdDanger');
      photoInboxUi.list.appendChild(el('article', { class: 'lcdInboxCard' }, img,
        el('div', { class: 'lcdInboxCardBody' }, el('div', { class: 'lcdInboxMeta' }, fileName, state), time, noteBlock,
          el('div', { class: 'lcdInboxActions' }, action, remove))));
    });
    photoInboxUi.more.style.display = items.length > photoInboxVisible ? '' : 'none';
    if (!items.length) photoInboxUi.list.appendChild(el('p', { class: 'lcdSmall lcdInboxEmpty', text: photoInboxItems.length ? 'No photos match this search or filter.' : 'The box is empty. Add a stack whenever you’re ready.' }));
  }
  function photoInboxAddFiles(files) {
    if (!files.length) return;
    var accepted = files.filter(function (file) { return file && (String(file.type || '').indexOf('image/') === 0 || /\.(jpe?g|png|webp|heic|heif|avif|gif|tiff?)$/i.test(file.name || '')); });
    var skipped = files.length - accepted.length;
    accepted.forEach(function (file) { photoInboxBatchEntries.push({ file: file, filename: file.name || 'Photo', capturedAt: file.lastModified || 0, status: 'queued', error: null }); });
    photoInboxVisible = 60; photoInboxPaintQueue(); renderPhotoInboxList();
    if (skipped) toast(skipped + ' non-image file' + (skipped === 1 ? ' was' : 's were') + ' skipped.', 'err', 4500);
    if (accepted.length) photoInboxRunQueue();
  }
  function photoInboxProbeSize(file) {
    if (/jpe?g/i.test(file.type || '')) return walkJpegInfo(file);
    return file.slice(0, 40).arrayBuffer().then(function (buf) {
      var b = new Uint8Array(buf), v = new DataView(buf), text = function (start, end) { return String.fromCharCode.apply(null, b.slice(start, end)); };
      if (b.length >= 24 && v.getUint32(0) === 0x89504e47 && text(12, 16) === 'IHDR') return { width: v.getUint32(16), height: v.getUint32(20) };
      if (b.length >= 30 && text(0, 4) === 'RIFF' && text(8, 12) === 'WEBP') {
        var chunk = text(12, 16);
        if (chunk === 'VP8X') return { width: 1 + b[24] + b[25] * 256 + b[26] * 65536, height: 1 + b[27] + b[28] * 256 + b[29] * 65536 };
        if (chunk === 'VP8 ' && b[23] === 0x9d && b[24] === 0x01 && b[25] === 0x2a) return { width: v.getUint16(26, true) & 0x3fff, height: v.getUint16(28, true) & 0x3fff };
        if (chunk === 'VP8L' && b[20] === 0x2f) { var bits = v.getUint32(21, true); return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 }; }
      }
      return {};
    }).catch(function () { return {}; });
  }
  function photoInboxNormalize(file) {
    return walkNormalizePhoto(file, file.name).then(function (normal) {
      return new Promise(function (resolve, reject) {
        var url = URL.createObjectURL(normal.file), image = new Image();
        image.onload = function () {
          URL.revokeObjectURL(url);
          var scale = Math.min(1, 2048 / Math.max(image.naturalWidth || normal.width, image.naturalHeight || normal.height));
          var canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round((image.naturalWidth || normal.width) * scale)); canvas.height = Math.max(1, Math.round((image.naturalHeight || normal.height) * scale));
          var ctx = canvas.getContext('2d'); if (!ctx) return reject(new Error('This browser could not prepare the photo.'));
          ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(function (blob) {
            canvas.width = canvas.height = 1;
            if (!blob) return reject(new Error('This browser could not prepare the photo.'));
            if (blob.size > 4 * 1024 * 1024) return reject(new Error('This photo is still too large after preparation. Try a smaller copy.'));
            resolve(new File([blob], file.name || 'Photo.jpg', { type: 'image/jpeg', lastModified: file.lastModified || Date.now() }));
          }, 'image/jpeg', 0.88);
        };
        image.onerror = function () { URL.revokeObjectURL(url); reject(new Error('This browser could not read that photo. Try a JPEG, PNG or WebP copy.')); };
        image.src = url;
      });
    });
  }
  function photoInboxPrepare(file) {
    var direct = /^image\/(jpeg|png|webp)$/.test(file.type || '') && file.size <= 3.8 * 1024 * 1024;
    if (!direct) return photoInboxNormalize(file);
    return photoInboxProbeSize(file).then(function (size) {
      if (size.width && size.height && (size.width > 8192 || size.height > 8192 || size.width * size.height > 40000000)) return photoInboxNormalize(file);
      return file;
    });
  }
  function photoInboxUpload(entry) {
    var file = entry.file;
    return photoInboxPrepare(file).then(function (prepared) {
      var meta = { filename: entry.filename, capturedAt: entry.capturedAt || null, tzOffsetMinutes: new Date().getTimezoneOffset() };
      return api('/api/photo-inbox', { method: 'POST', body: prepared, headers: { 'Content-Type': prepared.type || 'image/jpeg', 'X-LCD-Meta': btoa(unescape(encodeURIComponent(JSON.stringify(meta)))) }, timeout: 120000 });
    }).then(function (result) {
      entry.status = 'stored'; entry.error = null; entry.file = null;
      photoInboxItems.unshift(result.item); S.cursor = Math.max(S.cursor, result.cursor || 0);
      renderPhotoInboxList();
    });
  }
  function photoInboxRunQueue() {
    if (photoInboxQueueRunning || photoInboxPaused) return;
    var queued = photoInboxBatchEntries.filter(function (entry) { return entry.status === 'queued'; }).length;
    if (!queued) { photoInboxPaintQueue(); return; }
    photoInboxQueueRunning = true; photoInboxPaintQueue();
    function next() { return photoInboxBatchEntries.find(function (entry) { return entry.status === 'queued'; }); }
    var workers = Array.from({ length: Math.min(2, queued) }, function () { return (async function () {
      while (!photoInboxPaused) {
        var entry = next(); if (!entry) break;
        entry.status = 'uploading'; entry.error = null; photoInboxPaintQueue();
        try { await photoInboxUpload(entry); }
        catch (e) { entry.status = 'error'; entry.error = e.message || 'Upload failed. Try again.'; }
        photoInboxPaintQueue();
      }
    })(); });
    Promise.all(workers).then(function () {
      photoInboxQueueRunning = false; photoInboxPaintQueue();
      if (!photoInboxPaused && photoInboxBatchEntries.some(function (entry) { return entry.status === 'queued'; })) photoInboxRunQueue();
    });
  }
  function photoInboxPaintQueue() {
    if (!photoInboxUi) return;
    var entries = photoInboxBatchEntries, stored = entries.filter(function (x) { return x.status === 'stored'; }).length,
      uploading = entries.filter(function (x) { return x.status === 'uploading'; }).length,
      waiting = entries.filter(function (x) { return x.status === 'queued'; }).length,
      failed = entries.filter(function (x) { return x.status === 'error'; });
    photoInboxUi.queueStatus.textContent = entries.length ? stored + ' stored · ' + uploading + ' uploading · ' + waiting + ' waiting · ' + failed.length + ' need retry' : 'Ready for a batch. Up to two photos upload at a time.';
    photoInboxUi.pause.querySelector('span').textContent = photoInboxPaused ? 'Resume uploads' : 'Pause uploads';
    photoInboxUi.pause.disabled = !photoInboxQueueRunning && !waiting && !photoInboxPaused;
    photoInboxUi.queueErrors.textContent = '';
    failed.slice(0, 10).forEach(function (entry) {
      var retry = btn('Retry', 'refresh', function () { entry.status = 'queued'; entry.error = null; photoInboxRunQueue(); photoInboxPaintQueue(); }, 'lcdGhost lcdSm');
      photoInboxUi.queueErrors.appendChild(el('div', { class: 'lcdInboxQueueError' }, el('span', { text: entry.filename + ' · ' + entry.error }), retry));
    });
    if (failed.length > 10) photoInboxUi.queueErrors.appendChild(el('p', { class: 'lcdSmall', text: (failed.length - 10) + ' more failed photos are available to retry.' }));
  }
  function startPhotoInboxAssignment(id) {
    closePhotoInbox(); photoInboxAssignId = id;
    if (photoInboxPickingBanner) photoInboxPickingBanner.remove();
    photoInboxPickingBanner = el('div', { id: 'lcdInboxPicking', class: 'lcdUi lcdGlass', role: 'status' },
      el('b', { text: 'Choose a bay for this photo' }), el('span', { text: 'Tap or click a mapped bay in the store.' }), btn('Cancel', 'x', cancelPhotoInboxAssignment, 'lcdGhost lcdSm'));
    document.body.appendChild(photoInboxPickingBanner);
    toast('Photo selected. Choose its bay in the store.', 'ok');
  }
  function cancelPhotoInboxAssignment() {
    if (photoInboxPickingBanner) photoInboxPickingBanner.remove();
    photoInboxPickingBanner = null; photoInboxAssignId = null;
  }
  function openPhotoInboxAssignConfirm(bayId) {
    var item = photoInboxItems.find(function (x) { return x.id === photoInboxAssignId; });
    if (!item) { cancelPhotoInboxAssignment(); toast('That photo is no longer in the drop box. Reload the box and try again.', 'err'); return; }
    if (photoInboxPickingBanner) photoInboxPickingBanner.remove(); photoInboxPickingBanner = null;
    var info = BI().info(bayId), place = info ? locationText(info) : bayId;
    var current = S.current[bayId], message = el('p', { class: 'lcdSmall', text: 'Place “' + item.filename + '” in ' + (info ? place : bayId) + '? ' + (current ? 'The current bay photo will stay in history.' : 'This bay has no shared photo yet.') });
    var status = el('p', { class: 'lcdSmall', role: 'status', 'aria-live': 'polite' });
    var confirmButton = btn('Sort photo into this bay', 'check', function () {
      confirmButton.disabled = true; status.textContent = 'Checking the bay, then sorting the photo…';
      refresh(true).then(function () {
        return api('/api/photo-inbox/' + encodeURIComponent(item.id) + '/assign', { method: 'POST', json: { bayId: bayId, baseRev: S.revs[bayId] || 0 } });
      }).then(function (result) {
        S.revs[bayId] = result.rev; S.current[bayId] = Object.assign({ shared: true }, result.version); S.cursor = Math.max(S.cursor, result.cursor || 0);
        if (BI() && BI().applyShared) BI().applyShared(bayId, S.current[bayId]);
        item.status = 'assigned'; item.assignedBayId = bayId; item.assignedVersionId = result.version.id; item.note = result.item.note;
        photoInboxAssignId = null;
        var done = el('div', { class: 'lcdCol' }, el('p', { class: 'lcdP', text: 'Photo sorted. The previous bay photo remains in history.' }),
          btn('View bay', 'go', function () { closePanel(); openCard(bayId); }, 'lcdPrimary'),
          btn('Sort another photo', 'image', function () { closePanel(); openPhotoInbox(); }, 'lcdGhost'));
        openPanel('Photo sorted', done, null, bayId);
      }, function (e) {
        status.textContent = e.status === 409 ? 'That bay changed while you were choosing. Your photo is still safe in the drop box; choose the bay again to review its latest photo.' : e.message;
        confirmButton.disabled = false;
      });
    }, 'lcdPrimary lcdWide');
    var chooseAgain = btn('Choose a different bay', 'target', function () { closePanel(); startPhotoInboxAssignment(item.id); }, 'lcdGhost lcdWide');
    var back = btn('Back to the drop box', 'back', function () { photoInboxAssignId = null; closePanel(); openPhotoInbox(); }, 'lcdGhost lcdWide');
    photoInboxAssignId = null;
    openPanel('Sort photo into bay', el('div', { class: 'lcdCol lcdInboxConfirm' }, message, status, confirmButton, chooseAgain, back), null, bayId);
  }

  // ---------- menu + owner tools ----------
  var panel = null;
  var scrim = null;
  var panelReturnFocus = null;
  // Phones: the menu is a right-side drawer over a scrim. While it is open the joystick, look pad and buttons are
  // hidden and any held stick/look touch is released, so nothing keeps walking or turning behind the menu.
  function releaseInput() { try { if (typeof window.LCD_STOP_GAME_INPUT === 'function') window.LCD_STOP_GAME_INPUT(); else if (typeof window.mobileReleaseInput === 'function') window.mobileReleaseInput(); } catch (e) {} }
  function dockMenuButton() { return document.getElementById('lcdDockMenu'); }
  function setDockMenuExpanded(open) {
    var button = dockMenuButton();
    if (!button) return;
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.title = open ? 'Menu open' : 'Open menu';
  }
  function focusWithoutScroll(node) {
    if (!node || typeof node.focus !== 'function') return;
    try { node.focus({ preventScroll: true }); } catch (e) { node.focus(); }
  }
  function keepPanelFocus(e) {
    if (!panel) return;
    var nodes = Array.prototype.slice.call(panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'))
      .filter(function (node) { return node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden'; });
    if (!nodes.length) { e.preventDefault(); focusWithoutScroll(panel); return; }
    var first = nodes[0], last = nodes[nodes.length - 1];
    if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) { e.preventDefault(); focusWithoutScroll(last); }
    else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) { e.preventDefault(); focusWithoutScroll(first); }
  }
  function closePanel(restoreFocus) {
    var returnTarget = panelReturnFocus;
    if (panel) panel.remove(); panel = null;
    if (scrim) scrim.remove(); scrim = null;
    window.LCD_MODAL.set('menu', false);
    if (document.body.classList.contains('lcdMenuOpen')) { document.body.classList.remove('lcdMenuOpen'); releaseInput(); }
    panelReturnFocus = null;
    setDockMenuExpanded(false);
    if (restoreFocus) focusWithoutScroll(returnTarget && returnTarget.isConnected ? returnTarget : dockMenuButton());
  }
  function openPanel(title, body, back, sub) {
    var wasOpen = !!panel, menuSurface = title === 'Menu' || back === openMenu;
    if (!wasOpen || !panelReturnFocus) panelReturnFocus = menuSurface ? dockMenuButton() : document.activeElement;
    if (menuSurface && (!panelReturnFocus || panelReturnFocus === document.body)) panelReturnFocus = dockMenuButton();
    if (panel) panel.remove(); panel = null; exitLock(); window.LCD_MODAL.set('menu', true); setDockMenuExpanded(menuSurface);
    if (isTouch) {
      if (!wasOpen) releaseInput();
      document.body.classList.add('lcdMenuOpen');
      if (!scrim) {
        scrim = el('div', { id: 'lcdScrim', class: 'lcdUi', 'aria-hidden': 'true' });
        var stop = function (e) { e.preventDefault(); e.stopPropagation(); };
        ['pointerdown', 'pointermove', 'touchstart', 'touchmove'].forEach(function (t) { scrim.addEventListener(t, stop, { passive: false }); });
        // Close on a real tap only: a drag that starts on the scrim (thumb sliding off the stick, a scroll attempt) must not dismiss the menu.
        var sd = null;
        scrim.addEventListener('pointerdown', function (e) { sd = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
        scrim.addEventListener('pointercancel', function () { sd = null; });
        scrim.addEventListener('pointerup', function (e) { stop(e); var d = sd; sd = null; if (d && d.id === e.pointerId && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 10) closePanel(true); });
        document.body.appendChild(scrim);
      }
    }
    var heading = sub
      ? el('div', { id: 'lcdPanelTitle', class: 'lcdPanelTitle' }, el('b', { text: title }), el('span', { class: 'lcdPanelSub', text: sub }))
      : el('b', { id: 'lcdPanelTitle', class: 'lcdPanelTitle', text: title });
    panel = el('section', { id: 'lcdPanel', class: 'lcdUi lcdGlass' + (back ? ' lcdSub' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'lcdPanelTitle', tabindex: '-1' },
      el('header', { class: 'lcdCardHead lcdPanelHead' },
        back ? el('button', { type: 'button', class: 'lcdIconBtn', 'aria-label': 'Back', onclick: back }, icon('back')) : null,
        heading,
        el('button', { type: 'button', class: 'lcdIconBtn', 'aria-label': 'Close', onclick: function () { closePanel(true); } }, icon('x'))),
      el('div', { class: 'lcdPanelBody' }, body));
    ['touchmove', 'pointerdown'].forEach(function (t) { panel.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
    document.body.appendChild(panel);
    var initialFocus = panel.querySelector('.lcdItem, .lcdPanelHead .lcdIconBtn, button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])');
    focusWithoutScroll(initialFocus || panel);
  }
  function item(label, iconName, onclick, badge, sub) { return el('button', { type: 'button', class: 'lcdItem', onclick: onclick }, icon(iconName), el('span', { text: label }), badge ? el('em', { class: 'lcdBadge', text: String(badge) }) : null, sub && isTouch ? icon('back', 'lcdChev') : null); }
  function menuSection(label, rows) {
    rows = (rows || []).filter(Boolean); if (!rows.length) return null;
    return el('section', { class: 'lcdMenuSection' }, el('h3', { class: 'lcdMenuHeading', text: label }), rows);
  }
  function menuDisclosure(label, rows) {
    rows = (rows || []).filter(Boolean); if (!rows.length) return null;
    return el('details', { class: 'lcdMenuDisclosure' }, el('summary', { class: 'lcdMenuHeading' }, el('span', { text: label }), icon('back', 'lcdCtxChev')), el('div', { class: 'lcdMenuDisclosureBody' }, rows));
  }
  // ---------- bulk bay image board ----------
  function bulkDraftAccount() { return LOCAL ? 'local' : (S.me && S.me.id ? String(S.me.id) : null); }
  function bulkDraftOpenDB() {
    if (bulkDraftDB) return Promise.resolve(bulkDraftDB);
    if (bulkDraftOpen) return bulkDraftOpen;
    bulkDraftOpen = new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error('This browser does not support saved photo drafts.')); return; }
      var request = indexedDB.open('lcd-bulk-capture-drafts', 2);
      request.onupgradeneeded = function () {
        var db = request.result;
        if (!db.objectStoreNames.contains('captures')) { var store = db.createObjectStore('captures', { keyPath: 'key' }); store.createIndex('accountId', 'accountId', { unique: false }); }
        if (!db.objectStoreNames.contains('updates')) { var updates = db.createObjectStore('updates', { keyPath: 'key' }); updates.createIndex('accountId', 'accountId', { unique: false }); }
      };
      request.onsuccess = function () { bulkDraftDB = request.result; bulkDraftDB.onversionchange = function () { bulkDraftDB.close(); bulkDraftDB = null; }; resolve(bulkDraftDB); };
      request.onerror = function () { reject(request.error || new Error('Could not open saved photo drafts.')); };
    }).catch(function (e) { bulkDraftOpen = null; throw e; });
    return bulkDraftOpen;
  }
  function bulkDraftKey(entry, accountId) { return (accountId || bulkDraftAccount() || 'unknown') + '|' + entry.id; }
  function bulkAssignmentDraftKey(accountId, assignmentId, targetId) { return accountId + '|' + assignmentId + '|' + targetId; }
  function bulkPersistEntry(entry) {
    var accountId = bulkDraftAccount();
    if (!accountId || !entry || !entry.file || entry.status === 'published') return Promise.resolve();
    return bulkDraftOpenDB().then(function (db) { return new Promise(function (resolve, reject) {
      var record = { key: bulkDraftKey(entry, accountId), accountId: accountId, id: entry.id, targetId: entry.targetId || null, name: entry.name || 'Photo', blob: entry.file,
        status: entry.status, error: entry.error ? { kind: entry.error.kind || 'upload', message: String(entry.error.message || 'Upload needs attention.').slice(0, 240) } : null,
        createdAt: entry.createdAt || Date.now(), updatedAt: Date.now(), groupKey: bulkState.groupKey, layer: bulkState.layer };
      var tx = db.transaction('captures', 'readwrite'); tx.objectStore('captures').put(record); tx.oncomplete = function () { entry.draftSaved = true; resolve(); }; tx.onerror = function () { entry.draftSaved = false; reject(tx.error || new Error('Could not save this photo draft.')); }; tx.onabort = function () { entry.draftSaved = false; reject(tx.error || new Error('Could not save this photo draft.')); };
    }); });
  }
  function bulkDeleteDraft(entry) {
    var accountId = bulkDraftAccount(); if (!accountId || !entry) return Promise.resolve();
    return bulkDraftOpenDB().then(function (db) { return new Promise(function (resolve, reject) {
      var tx = db.transaction('captures', 'readwrite'); tx.objectStore('captures').delete(bulkDraftKey(entry, accountId)); tx.oncomplete = resolve; tx.onerror = function () { reject(tx.error); }; tx.onabort = function () { reject(tx.error); };
    }); });
  }
  function bulkQueueAssignmentChange(assignmentId, change) {
    var accountId = bulkDraftAccount(), desired = {};
    (change.skipIds || []).forEach(function (id) { desired[id] = true; });
    (change.unskipIds || []).forEach(function (id) { desired[id] = false; });
    if (!accountId || !Object.keys(desired).length) return Promise.resolve();
    return bulkDraftOpenDB().then(function (db) { return new Promise(function (resolve, reject) {
      var tx = db.transaction('updates', 'readwrite'), store = tx.objectStore('updates'), at = Date.now();
      Object.keys(desired).forEach(function (targetId) { store.put({ key: bulkAssignmentDraftKey(accountId, assignmentId, targetId), accountId: accountId, assignmentId: assignmentId, targetId: targetId, skipped: desired[targetId], at: at }); });
      tx.oncomplete = resolve; tx.onerror = function () { reject(tx.error); }; tx.onabort = function () { reject(tx.error); };
    }); });
  }
  function bulkClearAssignmentChanges(accountId, records) {
    if (!accountId || !records || !records.length) return Promise.resolve();
    return bulkDraftOpenDB().then(function (db) { return new Promise(function (resolve, reject) {
      var tx = db.transaction('updates', 'readwrite'), store = tx.objectStore('updates'); records.forEach(function (r) { store.delete(r.key); });
      tx.oncomplete = resolve; tx.onerror = function () { reject(tx.error); }; tx.onabort = function () { reject(tx.error); };
    }); });
  }
  function bulkFlushAssignmentChanges(data) {
    var accountId = bulkDraftAccount(); if (!accountId) return Promise.resolve(false);
    return bulkDraftOpenDB().then(function (db) { return new Promise(function (resolve, reject) {
      var request = db.transaction('updates', 'readonly').objectStore('updates').index('accountId').getAll(accountId);
      request.onsuccess = function () { resolve(request.result || []); }; request.onerror = function () { reject(request.error); };
    }); }).then(function (records) {
      if (!records.length) return false;
      var tasks = data.assignments || [], byTask = {}, stale = [];
      records.forEach(function (record) {
        var task = tasks.find(function (t) { return t.id === record.assignmentId; });
        if (!task) { stale.push(record); return; }
        if (task.status === 'resolved' || (record.skipped && (task.doneIds || []).indexOf(record.targetId) >= 0)) { stale.push(record); return; }
        (byTask[task.id] || (byTask[task.id] = { task: task, skipIds: [], unskipIds: [], records: [] })).records.push(record);
        (record.skipped ? byTask[task.id].skipIds : byTask[task.id].unskipIds).push(record.targetId);
      });
      var changed = false, chain = bulkClearAssignmentChanges(accountId, stale);
      Object.keys(byTask).forEach(function (id) {
        var pending = byTask[id]; chain = chain.then(function () {
          return api('/api/work/assignments/' + encodeURIComponent(id), { method: 'PATCH', json: { revision: pending.task.revision, skipIds: pending.skipIds, unskipIds: pending.unskipIds } }).then(function () {
            changed = true; return bulkClearAssignmentChanges(accountId, pending.records);
          });
        }).catch(function (e) { console.warn('Pending assignment progress is still waiting to sync:', e.message); });
      });
      return chain.then(function () { return changed; });
    }).catch(function (e) { console.warn('Pending assignment progress could not be checked:', e.message); return false; });
  }
  function bulkPersistEntryQuietly(entry) {
    bulkPersistEntry(entry).catch(function (e) {
      entry.draftSaved = false; bulkState.note = 'This photo is still in memory, but the browser could not save its recovery draft: ' + e.message;
      bulkPaint();
    });
  }
  function bulkRestoreDrafts() {
    var accountId = bulkDraftAccount(); if (!accountId || bulkDraftLoadedFor === accountId) return;
    bulkDraftLoadedFor = accountId;
    bulkDraftOpenDB().then(function (db) { return new Promise(function (resolve, reject) {
      var tx = db.transaction('captures', 'readonly'), request = tx.objectStore('captures').index('accountId').getAll(accountId);
      request.onsuccess = function () { resolve(request.result || []); }; request.onerror = function () { reject(request.error); };
    }); }).then(function (records) {
      var restored = 0;
      records.forEach(function (record) {
        if (!record || !record.blob || bulkState.items.some(function (x) { return x.id === record.id; })) return;
        var file;
        try { file = record.blob instanceof File ? record.blob : new File([record.blob], record.name || 'Photo', { type: record.blob.type || 'image/jpeg', lastModified: record.createdAt || Date.now() }); }
        catch (e) { file = record.blob; }
        var interrupted = record.status === 'uploading' || record.status === 'preparing';
        var status = record.status === 'error' || interrupted ? 'error' : 'ready';
        var entry = { id: record.id, file: file, name: record.name || 'Photo', url: URL.createObjectURL(file), targetId: record.targetId || null, status: status, error: interrupted ? { kind: 'interrupted', message: 'Capture was interrupted before the publish result arrived. Review it before retrying.' } : status === 'error' ? record.error : null, out: null, createdAt: record.createdAt, draftSaved: true };
        bulkState.items.push(entry); var suffix = String(record.id).match(/-(\d+)$/); bulkState.nextId = Math.max(bulkState.nextId, suffix ? +suffix[1] + 1 : bulkState.nextId + 1);
        if (record.groupKey) bulkState.groupKey = record.groupKey;
        if (record.layer) bulkState.layer = record.layer;
        restored++;
      });
      if (restored) { bulkState.note = restored + ' saved photo draft' + (restored === 1 ? '' : 's') + ' restored in this browser. Review the board and publish when ready.'; bulkPaint(); }
    }).catch(function (e) { bulkDraftLoadedFor = null; console.warn('Bay capture drafts could not be restored:', e); });
  }
  function bulkIndexTargets() {
    var slots = BI() && BI().slots ? BI().slots() : [], groups = {}, map = {};
    slots.filter(function (s) { return s.whole && s.fixtureType !== 'endcap' && s.face !== 'EC'; }).forEach(function (s) {
      map[s.id] = s; var key = (s.fixtureId || s.aisle || 'fixture') + '|' + (s.face || 'face');
      if (!groups[key]) groups[key] = { key: key, fixtureId: s.fixtureId || s.aisle || 'fixture', aisle: s.aisle || s.fixtureId || 'Fixture', face: s.face || '', fixtureType: s.fixtureType || 'fixture', slots: [] };
      groups[key].slots.push(s);
    });
    Object.keys(groups).forEach(function (k) {
      var g = groups[k], uniqueBays = {};
      g.slots.forEach(function (s) { uniqueBays[String(s.bay)] = true; });
      if (Object.keys(uniqueBays).length < 2) { g.slots.forEach(function (s) { delete map[s.id]; }); delete groups[k]; return; }
      g.slots.sort(function (a, b) { return (+a.bay || 0) - (+b.bay || 0) || (a.overstock === b.overstock ? a.id.localeCompare(b.id) : a.overstock ? -1 : 1); });
    });
    bulkTargetMap = map;
    return Object.keys(groups).map(function (key) { return groups[key]; }).sort(function (a, b) { return a.aisle.localeCompare(b.aisle, undefined, { numeric: true }) || a.face.localeCompare(b.face, undefined, { numeric: true }); });
  }
  function bulkFaceName(face) { return ({ W: 'West side', E: 'East side', N: 'North side', S: 'South side' })[face] || face; }
  function bulkLayerName(overstock) { return overstock ? 'Top stock' : 'Selling shelves'; }
  function bulkGroupKeyForSlot(slot) { return (slot && (slot.fixtureId || slot.aisle) || 'fixture') + '|' + (slot && slot.face || 'face'); }
  function bulkGroupLabel(group) {
    if (!group) return 'Fixture face';
    var type = String(group.fixtureType || '').toLowerCase(), face = bulkFaceName(group.face || '');
    if (/cooler|freezer/.test(type)) return (group.aisle || 'Cold case') + ' · Door ' + (group.face || face);
    if (/wall/.test(type)) return (group.aisle || 'Wall') + ' · ' + face;
    return (group.aisle || group.fixtureId || 'Fixture') + ' · ' + face;
  }
  function bulkEntryForTarget(id) {
    for (var i = bulkState.items.length - 1; i >= 0; i--) { var x = bulkState.items[i]; if (x.targetId === id && x.status !== 'published') return x; }
    return null;
  }
  function bulkReadyCount() {
    return bulkState.items.filter(function (x) { return x.targetId && (x.status === 'ready' || (x.status === 'error' && (!x.error || x.error.kind !== 'conflict'))); }).length;
  }
  function bulkStatusText() {
    if (bulkState.running) return 'Publishing ' + bulkState.runDone + ' of ' + bulkState.runTotal + ' staged photos…';
    var conflicts = bulkState.items.filter(function (x) { return x.status === 'error' && x.error && x.error.kind === 'conflict'; }).length;
    var failed = bulkState.items.filter(function (x) { return x.status === 'error' && (!x.error || x.error.kind !== 'conflict'); }).length;
    if (bulkState.note) return bulkState.note;
    if (conflicts) return conflicts + ' bay' + (conflicts === 1 ? '' : 's') + ' changed during editing. Review before replacing.';
    if (failed) return failed + ' photo' + (failed === 1 ? '' : 's') + ' need attention.';
    if (bulkReadyCount()) return 'Photos are staged. Publish when the gondola face looks right.';
    return bulkState.items.length ? 'Choose bays for the staged photos, then publish.' : 'No photos staged yet.';
  }
  function bulkVisibleSlots(group) {
    var q = (bulkState.search || '').trim().toLocaleLowerCase();
    return group.slots.filter(function (s) {
      if (!s.whole) return false;
      if (bulkState.layer === 'selling' && s.overstock) return false;
      if (bulkState.layer === 'overstock' && !s.overstock) return false;
      if (!q) return true;
      return (s.id + ' ' + s.category + ' ' + s.bay).toLocaleLowerCase().indexOf(q) >= 0;
    });
  }
  function bulkCleanupPreviewUrls() {
    bulkPreviewUrls.forEach(function (u) { try { URL.revokeObjectURL(u); } catch (e) {} }); bulkPreviewUrls = [];
  }
  function bulkAddFiles(fileList, targetId) {
    var files = Array.prototype.slice.call(fileList || []), added = [], skipped = 0, matched = 0, firstMatched = null;
    files.forEach(function (file) {
      if (!file || !/^image\//i.test(file.type || 'image/')) { skipped++; return; }
      if (file.size > 40 * 1024 * 1024) { skipped++; return; }
      var entry = { id: 'bulk-' + (bulkState.nextId++), file: file, name: file.name || 'Photo', url: URL.createObjectURL(file), targetId: null, status: 'ready', error: null, out: null };
      bulkState.items.push(entry); added.push(entry);
      var named = '';
      try { named = (file.name || '').replace(/\.[^.]+$/, ''); } catch (e) {}
      var resolved = BI() && BI().resolve ? BI().resolve(named) : null;
      if (targetId && added.length === 1 && bulkTargetMap[targetId]) { bulkAssign(entry, targetId, true); matched++; firstMatched = bulkTargetMap[targetId]; }
      else if (resolved && bulkTargetMap[resolved] && !bulkEntryForTarget(resolved)) { bulkAssign(entry, resolved, true); matched++; if (!firstMatched) firstMatched = bulkTargetMap[resolved]; }
      else if (resolved && bulkTargetMap[resolved]) { entry.targetId = null; }
    });
    if (added.length) {
      if (firstMatched) bulkState.groupKey = bulkGroupKeyForSlot(firstMatched);
      bulkState.note = added.length + ' photo' + (added.length === 1 ? '' : 's') + ' added' + (matched ? ' · ' + matched + ' placed from file names' : '') + (skipped ? ' · ' + skipped + ' skipped' : '') + '.';
      if (matched && added.length === matched) bulkState.selectedFileId = null;
      if (bulkUi && bulkUi.trayDetails) bulkUi.trayDetails.open = true;
      added.forEach(bulkPersistEntryQuietly);
    } else if (skipped) bulkState.note = 'Choose image files up to 40 MB each. ' + skipped + ' file' + (skipped === 1 ? ' was' : 's were') + ' skipped.';
    bulkPaint();
    return added;
  }
  function bulkAssign(entry, targetId, silent) {
    if (!entry || !bulkTargetMap[targetId] || bulkState.running || entry.status === 'published') return false;
    bulkState.items.forEach(function (other) { if (other !== entry && other.targetId === targetId && other.status !== 'published') { other.targetId = null; other.out = null; other.status = 'ready'; other.error = null; bulkPersistEntryQuietly(other); } });
    entry.targetId = targetId; entry.out = null; entry.status = 'ready'; entry.error = null; bulkState.selectedFileId = null;
    var slot = bulkTargetMap[targetId]; bulkState.groupKey = bulkGroupKeyForSlot(slot);
    bulkPersistEntryQuietly(entry);
    if (!silent) bulkState.note = entry.name + ' placed on ' + targetId + '.';
    return true;
  }
  function bulkAssignClick(targetId) {
    if (bulkState.running) return;
    var entry = bulkState.items.find(function (x) { return x.id === bulkState.selectedFileId; });
    if (entry) bulkAssign(entry, targetId);
    else {
      entry = bulkEntryForTarget(targetId);
      if (entry) { bulkState.selectedFileId = entry.id; bulkState.note = entry.name + ' selected. Tap another bay to move it.'; }
      else bulkState.note = 'Select a photo in the tray, then tap this bay to place it.';
    }
    bulkPaint();
  }
  function bulkAutoPlace() {
    if (bulkState.running) return;
    var group = bulkUi && bulkUi.groups.find(function (g) { return g.key === bulkState.groupKey; });
    if (!group) return;
    var open = bulkVisibleSlots(group).filter(function (s) { return !bulkEntryForTarget(s.id); });
    var tray = bulkState.items.filter(function (x) { return !x.targetId && x.status === 'ready'; }), count = Math.min(open.length, tray.length);
    for (var i = 0; i < count; i++) bulkAssign(tray[i], open[i].id, true);
    bulkState.note = count ? count + ' unassigned photo' + (count === 1 ? '' : 's') + ' placed in bay order.' : 'No unassigned photos or open targets in this view.';
    bulkPaint();
  }
  function bulkRemoveEntry(entry) {
    if (bulkState.running) return;
    bulkDeleteDraft(entry).catch(function (e) { console.warn('Bay photo draft could not be removed:', e); });
    if (entry.url) URL.revokeObjectURL(entry.url);
    bulkState.items = bulkState.items.filter(function (x) { return x !== entry; });
    if (bulkState.selectedFileId === entry.id) bulkState.selectedFileId = null;
    bulkState.note = entry.status === 'published' ? 'Removed from the tray. The published bay photo stays in the simulator.' : 'Photo removed from the tray.';
    bulkPaint();
  }
  function bulkPatchAssignment(change) {
    var id = bulkState.assignmentId;
    if (!id || LOCAL) return Promise.resolve(null);
    change = change || {};
    var request = bulkAssignmentPatchQueue.catch(function () {}).then(function () {
      return bulkQueueAssignmentChange(id, change || {}).catch(function (e) { console.warn('Assignment progress recovery could not be saved:', e); });
    }).then(function () {
      var body = Object.assign({ revision: bulkState.assignmentRevision }, change || {});
      return api('/api/work/assignments/' + encodeURIComponent(id), { method: 'PATCH', json: body });
    }).then(function (data) {
      if (bulkState.assignmentId === id && data && data.assignment) bulkState.assignmentRevision = data.assignment.revision;
      var accountId = bulkDraftAccount(), targets = (change.skipIds || []).concat(change.unskipIds || []), keys = {};
      targets.forEach(function (targetId) { keys[bulkAssignmentDraftKey(accountId, id, targetId)] = 1; });
      return bulkClearAssignmentChanges(accountId, Object.keys(keys).map(function (key) { return { key: key }; })).catch(function (e) { console.warn('Synced assignment progress draft could not be removed:', e); }).then(function () { return data; });
    });
    bulkAssignmentPatchQueue = request.catch(function (e) { toast('Assignment progress did not sync. ' + e.message, 'err', 6000); });
    return request;
  }
  function bulkClearTray() {
    if (bulkState.running) return;
    bulkState.items.forEach(function (x) { bulkDeleteDraft(x).catch(function (e) { console.warn('Bay photo draft could not be removed:', e); }); });
    bulkState.items.forEach(function (x) { if (x.url) URL.revokeObjectURL(x.url); });
    bulkState.items = []; bulkState.selectedFileId = null; bulkState.note = 'Tray cleared. Published photos remain assigned to their bays.'; bulkPaint();
  }
  function bulkMakeTarget(slot, token) {
    var staged = bulkEntryForTarget(slot.id), layer = bulkLayerName(!!slot.overstock);
    var state = staged ? (staged.status === 'error' ? 'Needs attention' : staged.status === 'uploading' ? 'Publishing…' : staged.status === 'preparing' ? 'Preparing…' : 'Ready to publish') : (BI().customKind(slot.id) === 'placeholder' || BI().customKind(slot.id) === 'model' ? 'Original placeholder' : 'Current photo');
    var preview = el('span', { class: 'lcdBulkTargetPreview' });
    var imageUrl = staged && staged.url ? Promise.resolve(staged.url) : ((BI().customKind(slot.id) === 'placeholder' || BI().customKind(slot.id) === 'model') ? Promise.resolve(null) : BI().thumbUrl(slot.id));
    imageUrl.then(function (url) {
      if (!url) return;
      if (token !== bulkPaintToken) { if (!staged && url.indexOf('blob:') === 0) URL.revokeObjectURL(url); return; }
      if (!staged && url.indexOf('blob:') === 0) bulkPreviewUrls.push(url);
      preview.appendChild(el('img', { src: url, alt: (staged ? 'Staged' : 'Current') + ' image for ' + slot.id, loading: 'lazy', decoding: 'async' }));
    }).catch(function () {});
    var label = el('span', { class: 'lcdBulkTargetLabel' }, el('b', { text: layer }), el('small', { text: state }));
    var target = el('button', { type: 'button', class: 'lcdBulkTarget' + (slot.overstock ? ' isTopStock' : ' isSelling') + (staged ? ' hasPhoto' : ' isEmpty') + (bulkState.selectedFileId ? ' canReceive' : '') + (bulkState.selectedFileId && staged && staged.id === bulkState.selectedFileId ? ' isSelected' : ''), 'data-bulk-target': slot.id, 'aria-label': slot.id + ', ' + layer + ', ' + state, disabled: bulkState.running,
      onclick: function () { bulkAssignClick(slot.id); },
      ondragover: function (e) { e.preventDefault(); e.currentTarget.classList.add('dragOver'); },
      ondragleave: function (e) { e.currentTarget.classList.remove('dragOver'); },
      ondrop: function (e) { e.preventDefault(); e.stopPropagation(); e.currentTarget.classList.remove('dragOver'); var id = e.dataTransfer && e.dataTransfer.getData('text/plain'), dragged = id && bulkState.items.find(function (x) { return x.id === id; }); if (dragged) { bulkAssign(dragged, slot.id); bulkPaint(); } else if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { bulkAddFiles(e.dataTransfer.files, slot.id); } }
    }, preview, !staged && (BI().customKind(slot.id) === 'placeholder' || BI().customKind(slot.id) === 'model') ? el('span', { class: 'lcdBulkTargetEmpty' }, icon('image'), el('small', { text: bulkState.selectedFileId ? 'Tap to place' : 'Drop or tap' })) : null, label);
    return target;
  }
  function bulkPaint() {
    if (!bulkUi || (bulkBoard && bulkBoard.style.display === 'none')) return;
    bulkCleanupPreviewUrls(); var token = ++bulkPaintToken;
    var gridLeft = bulkUi.grid.scrollLeft, trayLeft = bulkUi.tray.scrollLeft;
    bulkUi.tray.textContent = '';
    bulkState.items.forEach(function (entry) {
      var title = el('button', { type: 'button', class: 'lcdBulkAssetPick' + (entry.id === bulkState.selectedFileId ? ' isSelected' : '') + (entry.targetId ? ' isAssigned' : ''), 'aria-pressed': entry.id === bulkState.selectedFileId ? 'true' : 'false', disabled: bulkState.running || entry.status === 'published', draggable: entry.status !== 'published', title: entry.name,
        onclick: function () { if (bulkState.running || entry.status === 'published') return; bulkState.selectedFileId = bulkState.selectedFileId === entry.id ? null : entry.id; bulkState.note = bulkState.selectedFileId ? 'Now tap a bay or drag this photo onto a bay.' : ''; bulkPaint(); },
        ondragstart: function (e) { if (entry.status === 'published' || bulkState.running) { e.preventDefault(); return; } bulkState.selectedFileId = entry.id; e.dataTransfer.setData('text/plain', entry.id); e.dataTransfer.effectAllowed = 'move'; }
      }, entry.url ? el('img', { src: entry.url, alt: '', loading: 'lazy', decoding: 'async' }) : el('span', { class: 'lcdBulkAssetDone' }, icon('check')), el('span', { class: 'lcdBulkAssetName', text: entry.name }), el('small', { text: entry.status === 'published' ? 'Published' : entry.error && entry.error.kind === 'conflict' ? 'Changed elsewhere' : entry.status === 'uploading' ? 'Publishing…' : entry.status === 'preparing' ? 'Preparing…' : entry.targetId ? bulkTargetMap[entry.targetId] ? '→ ' + entry.targetId : 'Assigned' : 'Unassigned' }));
      var card = el('article', { class: 'lcdBulkAsset' + (entry.status === 'error' ? ' hasError' : ''), title: entry.error && entry.error.message || null }, title);
      if (entry.status === 'error') {
        card.appendChild(el('small', { class: 'lcdBulkAssetError', text: entry.error && entry.error.message || 'Upload failed.' }));
        if (!bulkState.running && entry.error && entry.error.kind === 'conflict') card.appendChild(btn('Replace latest', 'refresh', function () { bulkRetryEntry(entry); }, 'lcdSm lcdBulkRetry'));
      }
      if (!bulkState.running && entry.status !== 'published') card.appendChild(btn('', 'x', function () { bulkRemoveEntry(entry); }, 'lcdTextBtn lcdBulkRemove', { 'aria-label': 'Remove ' + entry.name }));
      bulkUi.tray.appendChild(card);
    });
    if (!bulkState.items.length) bulkUi.tray.appendChild(el('div', { class: 'lcdBulkTrayEmpty', text: 'Your uploaded photos will appear here. Select one, then tap a bay to place it.' }));
    bulkUi.tray.scrollLeft = trayLeft;
    bulkUi.grid.textContent = '';
    var group = bulkUi.groups.find(function (g) { return g.key === bulkState.groupKey; });
    if (bulkUi.group.value !== bulkState.groupKey) bulkUi.group.value = bulkState.groupKey;
    var slots = group ? bulkVisibleSlots(group) : [];
    var bayCount = Object.keys(slots.reduce(function (set, slot) { set[String(slot.bay)] = true; return set; }, {})).length;
    bulkUi.gridTitle.textContent = group ? bayCount + ' bays' : 'No gondola faces available';
    bulkUi.faceTitle.textContent = group ? group.aisle + (group.face ? ' · ' + bulkFaceName(group.face) : '') : 'Bay photo board';
    if (!slots.length) bulkUi.grid.appendChild(el('p', { class: 'lcdSmall lcdBulkEmpty', text: group ? 'No targets match this view.' : 'The simulator has no mapped gondola faces.' }));
    var bays = {};
    slots.forEach(function (slot) { (bays[slot.bay] || (bays[slot.bay] = [])).push(slot); });
    Object.keys(bays).sort(function (a, b) { return (+a || 0) - (+b || 0); }).forEach(function (bayNo) {
      var baySlots = bays[bayNo].sort(function (a, b) { return a.overstock === b.overstock ? a.id.localeCompare(b.id) : a.overstock ? -1 : 1; });
      var top = baySlots.find(function (s) { return s.overstock; }), sale = baySlots.find(function (s) { return !s.overstock; });
      var info = sale || top, card = el('section', { class: 'lcdBulkBay' }, el('header', { class: 'lcdBulkBayHead' }, el('b', { text: 'Bay ' + String(bayNo).padStart(2, '0') }), el('small', { text: info && info.category || '' })));
      if (top) card.appendChild(bulkMakeTarget(top, token));
      if (sale) card.appendChild(bulkMakeTarget(sale, token));
      bulkUi.grid.appendChild(card);
    });
    bulkUi.grid.scrollLeft = gridLeft;
    var ready = bulkReadyCount(), unassigned = bulkState.items.filter(function (x) { return !x.targetId && x.status !== 'published'; }).length, placedBays = {};
    slots.forEach(function (slot) { if (bulkState.items.some(function (x) { return x.targetId === slot.id; })) placedBays[String(slot.bay)] = true; });
    var facePlaced = Object.keys(placedBays).length;
    bulkUi.summary.textContent = facePlaced + ' / ' + bayCount + ' bays';
    bulkUi.faceContext.textContent = bayCount ? 'Assign photos or capture in sequence.' : 'Choose a face in settings to begin.';
    var selectedPhoto = bulkState.items.some(function (entry) { return entry.id === bulkState.selectedFileId && entry.status !== 'published'; });
    bulkUi.gridHint.textContent = selectedPhoto ? 'Tap a bay to place the selected photo.' : bulkState.items.length ? 'Select a photo, then tap a bay.' : 'Add photos or capture in sequence.';
    bulkUi.trayCount.textContent = bulkState.items.length + ' photo' + (bulkState.items.length === 1 ? '' : 's');
    bulkUi.trayDetails.hidden = !bulkState.items.length;
    bulkUi.status.textContent = bulkStatusText();
    bulkUi.publish.textContent = bulkState.running ? 'Publishing…' : (ready ? 'Publish ' + ready + ' update' + (ready === 1 ? '' : 's') : bulkState.items.length ? 'Place photos to publish' : 'Add photos to publish');
    bulkUi.publish.disabled = bulkState.running || !ready;
    bulkUi.walk.disabled = bulkState.running;
    bulkUi.choose.disabled = bulkState.running; bulkUi.auto.disabled = bulkState.running || !unassigned; bulkUi.clear.disabled = bulkState.running || !bulkState.items.length;
    bulkUi.group.disabled = bulkState.running; bulkUi.layer.disabled = bulkState.running; bulkUi.search.disabled = bulkState.running;
    bulkUi.stop.style.display = bulkState.running ? '' : 'none';
  }
  function bulkBuildBoard() {
    var groups = bulkIndexTargets(); bulkUi = null;
    if (!groups.some(function (g) { return g.key === bulkState.groupKey; })) bulkState.groupKey = groups.length ? groups[0].key : '';
    var fileInput = el('input', { class: 'lcdHiddenInput', type: 'file', accept: 'image/*', multiple: true, 'aria-label': 'Choose multiple bay photos' });
    var group = el('select', { class: 'lcdInput', 'aria-label': 'Gondola and side', onchange: function () { bulkState.groupKey = group.value; bulkPaint(); } });
    groups.forEach(function (g) { group.appendChild(el('option', { value: g.key, text: bulkGroupLabel(g) })); });
    group.value = bulkState.groupKey;
    var layer = el('select', { class: 'lcdInput', 'aria-label': 'Image layer', onchange: function () { bulkState.layer = layer.value; bulkPaint(); } }, el('option', { value: 'selling', text: 'Selling shelves' }), el('option', { value: 'overstock', text: 'Top stock' }), el('option', { value: 'all', text: 'Both layers' }));
    layer.value = bulkState.layer;
    var search = el('input', { class: 'lcdInput', type: 'search', placeholder: 'Find a bay or category', 'aria-label': 'Find a bay or category', value: bulkState.search, oninput: function () { bulkState.search = search.value; bulkPaint(); } });
    var choose = btn('Add photos', 'upload', function () { fileInput.click(); }, 'lcdGhost lcdBulkChoose');
    fileInput.addEventListener('change', function () { var files = Array.prototype.slice.call(fileInput.files || []); fileInput.value = ''; bulkAddFiles(files); });
    var walk = btn('Walk this face', 'camera', openWalkSetup, 'lcdPrimary lcdBulkWalk');
    var auto = btn('Place unassigned in order', 'grid', bulkAutoPlace, 'lcdGhost');
    var clear = btn('Clear tray', 'trash', bulkClearTray, 'lcdGhost');
    var publishButton = btn('Publish updates', 'check', function () { bulkStartPublish(); }, 'lcdPrimary lcdBulkPublish');
    var stop = btn('Stop after this set', 'x', function () { bulkState.cancelAfterGroup = true; bulkState.note = 'The current set will finish, then the remaining photos stay staged.'; bulkPaint(); }, 'lcdGhost'); stop.style.display = 'none';
    var status = el('p', { class: 'lcdSmall lcdBulkStatus', role: 'status', 'aria-live': 'polite' });
    var tray = el('div', { class: 'lcdBulkTray', 'aria-label': 'Uploaded photos' });
    var grid = el('div', { class: 'lcdBulkBlueprint', 'aria-label': 'Gondola face blueprint' });
    var gridTitle = el('b', { class: 'lcdBulkGridTitle' });
    var gridHint = el('span', { class: 'lcdSmall', text: 'Add photos or capture in sequence.' });
    var faceTitle = el('h2', { class: 'lcdBulkFaceTitle', text: 'Bay photos' });
    var faceContext = el('p', { class: 'lcdSmall lcdBulkContext' });
    var trayCount = el('span', { class: 'lcdBulkTrayCount', text: '0 photos' });
    var trayDetails = el('details', { class: 'lcdBulkTrayDetails' }, el('summary', null, el('span', { text: 'Photo tray' }), trayCount), tray);
    var advanced = el('details', { class: 'lcdBulkAdvanced' },
      el('summary', { text: 'Face settings and tools' }),
      el('div', { class: 'lcdBulkAdvancedContent' },
        el('div', { class: 'lcdBulkControls' }, el('label', { class: 'lcdBulkField' }, el('span', { text: 'Gondola face' }), group), el('label', { class: 'lcdBulkField' }, el('span', { text: 'Layer' }), layer), el('label', { class: 'lcdBulkField lcdBulkSearch' }, el('span', { text: 'Find a bay' }), search)),
        el('div', { class: 'lcdBulkTools' }, auto, clear)));
    bulkBoard = el('section', { id: 'lcdBulkBoard', class: 'lcdUi', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Bulk bay image board' },
      el('div', { class: 'lcdBulkRotatePrompt' }, el('b', { text: 'Turn your phone upright' }), el('p', { text: 'The Bay workspace opens in portrait mode.' }), btn('Back to store', 'back', closeBulkBoard, 'lcdGhost')),
      el('header', { class: 'lcdBulkHead' }, el('div', { class: 'lcdBulkHeading' }, el('span', { class: 'lcdBulkEyebrow', text: 'LOOSE CHANGE DEPOT · BAY WORKSPACE' }), faceTitle, faceContext), el('span', { class: 'lcdBulkSummary' }), btn('Done', 'x', closeBulkBoard, 'lcdGhost lcdBulkClose', { 'aria-label': 'Close bay photo board' })),
      el('div', { class: 'lcdBulkBody' },
        el('section', { class: 'lcdBulkQuick' }, el('div', { class: 'lcdBulkQuickCopy' }, el('b', { text: 'Update this face' }), el('p', { class: 'lcdSmall', text: 'Capture in order, or add a batch.' })), el('div', { class: 'lcdBulkQuickActions' }, walk, choose), fileInput),
        el('section', { class: 'lcdBulkMapSection' }, el('div', { class: 'lcdBulkMapHead' }, el('div', null, el('b', { text: 'Face blueprint' }), gridTitle), gridHint), grid),
        trayDetails,
        advanced),
      el('footer', { class: 'lcdBulkFooter' }, status, stop, publishButton));
    bulkUi = { groups: groups, fileInput: fileInput, group: group, layer: layer, search: search, choose: choose, walk: walk, auto: auto, clear: clear, publish: publishButton, stop: stop, status: status, tray: tray, trayDetails: trayDetails, trayCount: trayCount, grid: grid, gridTitle: gridTitle, gridHint: gridHint, faceTitle: faceTitle, faceContext: faceContext, summary: bulkBoard.querySelector('.lcdBulkSummary') };
    // The horizontal blueprint and tray can otherwise capture a vertical pan on
    // touch screens. Route a clearly vertical gesture to the board scroller.
    var bodyScroll = bulkBoard.querySelector('.lcdBulkBody'), pan = null;
    bodyScroll.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { pan = null; return; }
      var t = e.touches[0]; pan = { x: t.clientX, y: t.clientY, lastY: t.clientY, axis: '' };
    }, { passive: true });
    bodyScroll.addEventListener('touchmove', function (e) {
      if (!pan || e.touches.length !== 1) { pan = null; return; }
      var t = e.touches[0], dx = t.clientX - pan.x, dy = t.clientY - pan.y;
      if (!pan.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 8) pan.axis = Math.abs(dy) > Math.abs(dx) ? 'y' : 'x';
      if (pan.axis === 'y') { bodyScroll.scrollTop -= t.clientY - pan.lastY; if (e.cancelable) e.preventDefault(); }
      pan.lastY = t.clientY;
    }, { passive: false });
    ['touchend', 'touchcancel'].forEach(function (name) { bodyScroll.addEventListener(name, function () { pan = null; }, { passive: true }); });
    bulkBoard.addEventListener('dragover', function (e) { if (e.dataTransfer && (Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0 || Array.prototype.indexOf.call(e.dataTransfer.types || [], 'text/plain') >= 0)) { e.preventDefault(); bulkBoard.classList.add('dragOver'); } });
    bulkBoard.addEventListener('dragleave', function (e) { if (e.target === bulkBoard) bulkBoard.classList.remove('dragOver'); });
    bulkBoard.addEventListener('drop', function (e) { var target = e.target && e.target.closest ? e.target.closest('[data-bulk-target]') : null; if (target) return; e.preventDefault(); bulkBoard.classList.remove('dragOver'); if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) bulkAddFiles(e.dataTransfer.files); });
    document.body.appendChild(bulkBoard);
    bulkPaint();
  }
  function closeBulkBoard() {
    if (walkModal) walkCloseOverlay();
    if (bulkBoard) bulkBoard.style.display = 'none';
    document.body.classList.remove('lcdBulkOpen');
    bulkPaintToken++;
    bulkCleanupPreviewUrls();
    bulkState.assignmentId = null; bulkState.assignmentRevision = null; bulkState.preserveAssignmentContext = false;
    window.LCD_MODAL.set('bulk', false);
    releaseInput();
  }
  function openBulkBoard() {
    if (!bulkState.preserveAssignmentContext) { bulkState.assignmentId = null; bulkState.assignmentRevision = null; }
    bulkState.preserveAssignmentContext = false;
    if (panel) closePanel();
    if (card && !pv) closeCard();
    if (pv && pv.cancelPreview) pv.cancelPreview();
    if (!bulkBoard) bulkBuildBoard();
    bulkBoard.style.display = 'flex';
    document.body.classList.add('lcdBulkOpen');
    window.LCD_MODAL.set('bulk', true);
    releaseInput(); bulkPaint();
    var body = bulkBoard.querySelector('.lcdBulkBody'); if (body) body.scrollTop = 0;
    var close = bulkBoard.querySelector('.lcdBulkClose'); if (close) setTimeout(function () { close.focus(); }, 0);
  }
  function openBulkFace(fixtureId, face, endpoint) {
    if (!bulkUi) bulkBuildBoard();
    var group = bulkUi && bulkUi.groups.find(function (g) { return (g.fixtureId === fixtureId || g.aisle === fixtureId) && (face == null || g.face === face); });
    if (!group) { toast('This fixture face is not mapped for bulk photo updates.', 'err', 4000); return; }
    bulkState.groupKey = group.key;
    // The physical sticker at the first-numbered end has sortOrder -1; the
    // sticker at the opposite end has +1. Preserve this choice until the
    // user selects a different face or explicitly changes the walk direction.
    bulkState.walkReverse = endpoint === 1;
    bulkState.walkOriginGroup = group.key;
    openBulkBoard();
  }
  function walkTargets(groupKey, layer) {
    var group = bulkUi && bulkUi.groups.find(function (g) { return g.key === groupKey; });
    if (!group) return [];
    return group.slots.filter(function (s) { return s.whole && (layer === 'overstock' ? !!s.overstock : !s.overstock); }).sort(function (a, b) { return (+a.bay || 0) - (+b.bay || 0); });
  }
  function walkLabel(slot) { return 'Bay ' + String(slot && slot.bay || '').padStart(2, '0'); }
  function walkOrderedTargets(groupKey, layer, reverse) {
    var targets = walkTargets(groupKey, layer).slice();
    if (reverse) targets.reverse();
    return targets;
  }
  function walkRemoveModal() {
    if (walkModal && walkModal.parentNode) walkModal.parentNode.removeChild(walkModal);
    walkModal = null;
  }
  function walkCloseOverlay() {
    walkSession = null; walkRemoveModal();
    window.LCD_MODAL.set('walkCapture', false);
  }
  function walkRequestClose() {
    if (!walkModal) return;
    if (walkSession && walkSession.singlePhotoId) { walkCloseOverlay(); restorePhotoChoice(); return; }
    if (walkSession && walkSession.entries.length) {
      if (!confirm('Finish this pass and publish the ' + walkSession.entries.length + ' captured photo' + (walkSession.entries.length === 1 ? '' : 's') + '?')) return;
      walkFinishCapture(false); return;
    }
    walkCloseOverlay();
  }
  function openWalkSetup() {
    if (!bulkBoard || bulkState.running || walkModal) return;
    if (isTouch && innerWidth > innerHeight) { toast('Turn your phone upright to use the Bay workspace.'); return; }
    var groups = bulkUi.groups, groupSelect = el('select', { class: 'lcdInput', 'aria-label': 'Gondola face' });
    groups.forEach(function (g) { groupSelect.appendChild(el('option', { value: g.key, text: bulkGroupLabel(g) })); });
    groupSelect.value = groups.some(function (g) { return g.key === bulkState.groupKey; }) ? bulkState.groupKey : (groups[0] && groups[0].key || '');
    var layerSelect = el('select', { class: 'lcdInput', 'aria-label': 'Photo layer' }, el('option', { value: 'selling', text: 'Selling shelves' }), el('option', { value: 'overstock', text: 'Top stock' }));
    layerSelect.value = bulkState.layer === 'overstock' ? 'overstock' : 'selling';
    if (bulkState.assignmentId) { groupSelect.disabled = true; layerSelect.disabled = true; }
    var directionSelect = el('select', { class: 'lcdInput', 'aria-label': 'Starting end of the aisle' }, el('option', { value: 'forward', text: 'Start at the first bay' }), el('option', { value: 'reverse', text: 'Start at the last bay' }));
    directionSelect.value = bulkState.walkOriginGroup === groupSelect.value && bulkState.walkReverse ? 'reverse' : 'forward';
    var summary = el('div', { class: 'lcdWalkSetupSummary', role: 'status', 'aria-live': 'polite' });
    var picker = el('input', { class: 'lcdHiddenInput', type: 'file', accept: 'image/*', multiple: true, 'aria-label': 'Choose aisle photos in order' });
    var start = btn('Take bay photos', 'camera', function () { walkBeginCamera(groupSelect.value, layerSelect.value, directionSelect.value === 'reverse'); }, 'lcdPrimary lcdWalkSetupPrimary');
    var choose = btn('Choose a photo batch', 'image', function () { picker.click(); }, 'lcdGhost');
    function updateSummary() {
      var targets = walkOrderedTargets(groupSelect.value, layerSelect.value, directionSelect.value === 'reverse');
      var first = targets[0], last = targets[targets.length - 1];
      var forward = walkOrderedTargets(groupSelect.value, layerSelect.value, false);
      if (forward.length) {
        directionSelect.options[0].textContent = 'Start at ' + walkLabel(forward[0]);
        directionSelect.options[1].textContent = 'Start at ' + walkLabel(forward[forward.length - 1]);
      }
      summary.textContent = targets.length ? targets.length + ' bays · ' + walkLabel(first) + ' → ' + walkLabel(last) + '. Each shot advances one bay; the pass publishes when finished.' : 'No mapped bays are available for this face and layer.';
      start.disabled = !targets.length;
      choose.disabled = !targets.length;
    }
    groupSelect.addEventListener('change', function () { directionSelect.value = 'forward'; bulkState.walkOriginGroup = groupSelect.value; bulkState.walkReverse = false; updateSummary(); });
    layerSelect.addEventListener('change', updateSummary);
    directionSelect.addEventListener('change', function () { bulkState.walkOriginGroup = groupSelect.value; bulkState.walkReverse = directionSelect.value === 'reverse'; updateSummary(); });
    picker.addEventListener('change', function () {
      var files = Array.prototype.slice.call(picker.files || []); picker.value = '';
      if (files.length) walkStageFileBatch(files, groupSelect.value, layerSelect.value, directionSelect.value === 'reverse', null);
    });
    walkModal = el('section', { class: 'lcdUi lcdWalkOverlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Start an aisle photo pass' },
      el('div', { class: 'lcdWalkSetup lcdGlass' },
        el('header', { class: 'lcdWalkSetupHead' }, el('div', null, el('span', { class: 'lcdBulkEyebrow', text: 'AISLE WALK' }), el('h2', { text: 'Capture a face in sequence' }), el('p', { class: 'lcdSmall', text: 'Walk the gondola and tap once per bay. We assign every photo to the next bay.' })), el('button', { type: 'button', class: 'lcdIconBtn', 'aria-label': 'Close', onclick: walkRequestClose }, icon('x'))),
        el('div', { class: 'lcdWalkSetupFields' },
          el('label', { class: 'lcdBulkField' }, el('span', { text: 'Gondola face' }), groupSelect),
          el('label', { class: 'lcdBulkField' }, el('span', { text: 'Photo layer' }), layerSelect),
          el('label', { class: 'lcdBulkField' }, el('span', { text: 'Start at' }), directionSelect)),
        summary,
        el('p', { class: 'lcdSmall lcdWalkHistoryHint', text: 'Publishing replaces the current bay photo; its previous version remains in History.' }),
        el('div', { class: 'lcdWalkSetupActions' }, choose, start),
        el('p', { class: 'lcdSmall lcdWalkPickerHint', text: 'Take bay photos opens your phone camera for each bay (hold it upright, tap 0.5x). Batch option: select photos in walk order.' }), picker));
    updateSummary(); document.body.appendChild(walkModal); window.LCD_MODAL.set('walkCapture', true);
    setTimeout(function () { start.focus(); }, 0);
  }
  function walkStageFile(file, target, session) {
    if (!file || !/^image\//i.test(file.type || '') || file.size > 40 * 1024 * 1024 || !target) return null;
    var previous = bulkEntryForTarget(target.id);
    var entry = { id: 'walk-' + (bulkState.nextId++), file: file, name: file.name || target.id, url: URL.createObjectURL(file), targetId: null, status: 'ready', error: null, out: null };
    bulkState.items.push(entry); bulkAssign(entry, target.id, true);
    session.entries.push(entry); session.actions.push({ type: 'shot', targetIndex: session.index, entry: entry, previous: previous });
    return entry;
  }
  function walkStageFileBatch(files, groupKey, layer, reverse, active) {
    var targets = walkOrderedTargets(groupKey, layer, reverse), session = active || { groupKey: groupKey, layer: layer, targets: targets, index: 0, entries: [], actions: [] }, valid = [];
    files.forEach(function (file) { if (file && /^image\//i.test(file.type || '') && file.size <= 40 * 1024 * 1024) valid.push(file); });
    if (!targets.length || !valid.length) return;
    bulkState.groupKey = groupKey; bulkState.layer = layer;
    var offset = active ? active.index : 0, count = Math.min(targets.length - offset, valid.length);
    for (var i = 0; i < count; i++) { session.index = offset + i; walkStageFile(valid[i], targets[offset + i], session); }
    session.index = offset + count;
    var extra = Math.max(0, valid.length - count), skipped = files.length - valid.length;
    bulkState.note = session.entries.length + ' photos assigned in order' + (extra ? ' · ' + extra + ' extra file' + (extra === 1 ? '' : 's') + ' ignored' : '') + (skipped ? ' · ' + skipped + ' invalid or oversized file' + (skipped === 1 ? '' : 's') + ' skipped' : '') + '. Publishing now…';
    if (active) { walkFinishCapture(true); return; }
    walkCloseOverlay(); bulkPaint(); bulkStartPublish(session.entries);
  }
  /* Bay camera = the phone's own Camera app. The shutter opens <input type=file capture=environment>; on iPhone that is the system camera, where the
     0.5x (ultra-wide) lens is one tap and the photo comes back full resolution with its EXIF orientation. No live getUserMedia preview, no rotation,
     no lens switching here: the returned photo is only made upright (EXIF applied) and kept at its natural size, never cropped. */
  var WALK_SHOT_LABEL = 'Take bay photo (hold phone upright, tap 0.5x)';
  var WALK_MAX_PIXELS = 16777216; // iOS canvas limit; a larger photo is scaled down uniformly (never cropped)
  function walkDecodeUpright(file) { // -> { source, width, height } with EXIF orientation applied
    if (typeof createImageBitmap === 'function') {
      return createImageBitmap(file, { imageOrientation: 'from-image' }).then(function (bm) { return { source: bm, width: bm.width, height: bm.height, close: function () { try { bm.close(); } catch (e) {} } }; })
        .catch(function () { return walkDecodeImg(file); });
    }
    return walkDecodeImg(file);
  }
  function walkDecodeImg(file) { // <img> also applies EXIF orientation (image-orientation: from-image is the default)
    return loadImage(file).then(function (im) { return { source: im, width: im.naturalWidth, height: im.naturalHeight, close: function () { if (im._lcdObjectUrl) URL.revokeObjectURL(im._lcdObjectUrl); } }; });
  }
  function walkJpegInfo(file) { // EXIF orientation (1-8) and stored pixel size from a JPEG header; {} for anything else
    if (!file || !file.slice || !/jpe?g/i.test(file.type || '')) return Promise.resolve({});
    return file.slice(0, 262144).arrayBuffer().then(function (buf) {
      var v = new DataView(buf), out = {}, i = 2;
      if (v.byteLength < 4 || v.getUint16(0) !== 0xFFD8) return out;
      while (i + 4 <= v.byteLength) {
        if (v.getUint8(i) !== 0xFF) break;
        var m = v.getUint8(i + 1), len = v.getUint16(i + 2);
        if (m === 0xE1 && i + 10 <= v.byteLength && v.getUint32(i + 4) === 0x45786966) { // "Exif"
          var t = i + 10, le = v.getUint16(t) === 0x4949, ifd = t + v.getUint32(t + 4, le), n = ifd + 2 <= v.byteLength ? v.getUint16(ifd, le) : 0;
          for (var k = 0; k < n && ifd + 14 + k * 12 <= v.byteLength; k++) { var e = ifd + 2 + k * 12; if (v.getUint16(e, le) === 0x0112) out.orientation = v.getUint16(e + 8, le); }
        } else if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC && i + 9 <= v.byteLength) { out.height = v.getUint16(i + 5); out.width = v.getUint16(i + 7); break; }
        i += 2 + len;
      }
      return out;
    }).catch(function () { return {}; });
  }
  function walkNormalizePhoto(file, name) { // -> Promise<{ file, width, height, landscape }>: upright (EXIF applied once), natural size, never cropped
    return Promise.all([walkDecodeUpright(file), walkJpegInfo(file)]).then(function (r) {
      var img = r[0], info = r[1], w = img.width, h = img.height, o = info.orientation || 1, manual = 1;
      if (!(w > 0 && h > 0)) { img.close(); throw new Error('empty image'); }
      // Browsers apply EXIF orientation while decoding. If this one did not (decoded size equals the stored, unrotated size of a 90-degree photo), apply it here.
      if (o > 1 && info.width && info.height) {
        var swaps = o >= 5, applied = swaps ? (w === info.height && h === info.width) : true;
        if (swaps && !applied && w === info.width && h === info.height) manual = o;
      }
      var uw = manual >= 5 ? h : w, uh = manual >= 5 ? w : h;
      var s = Math.min(1, Math.sqrt(WALK_MAX_PIXELS / (uw * uh))), cw = Math.max(1, Math.round(uw * s)), ch = Math.max(1, Math.round(uh * s));
      var canvas = document.createElement('canvas'); canvas.width = cw; canvas.height = ch;
      var ctx = canvas.getContext('2d', { alpha: false }), dw = manual >= 5 ? ch : cw, dh = manual >= 5 ? cw : ch;
      var tf = { 2: [-1, 0, 0, 1, cw, 0], 3: [-1, 0, 0, -1, cw, ch], 4: [1, 0, 0, -1, 0, ch], 5: [0, 1, 1, 0, 0, 0], 6: [0, 1, -1, 0, cw, 0], 7: [0, -1, -1, 0, cw, ch], 8: [0, -1, 1, 0, 0, ch] }[manual];
      if (tf) ctx.setTransform(tf[0], tf[1], tf[2], tf[3], tf[4], tf[5]);
      ctx.drawImage(img.source, 0, 0, dw, dh); img.close(); // the whole frame: no crop
      return new Promise(function (res, rej) { canvas.toBlob(function (blob) { canvas.width = canvas.height = 1; if (!blob) return rej(new Error('encode failed')); res({ file: new File([blob], (name || 'bay') + '.jpg', { type: 'image/jpeg', lastModified: Date.now() }), width: cw, height: ch, landscape: cw > ch, exif: o, manual: manual }); }, 'image/jpeg', .92); });
    });
  }
  function walkBeginCamera(groupKey, layer, reverse, singleTarget) {
    var targets = singleTarget ? [singleTarget] : walkOrderedTargets(groupKey, layer, reverse);
    if (!targets.length) return;
    walkRemoveModal();
    if (!singleTarget) { bulkState.groupKey = groupKey; bulkState.layer = layer; }
    walkSession = { groupKey: groupKey, layer: layer, targets: targets, singlePhotoId: singleTarget && singleTarget.id, index: 0, entries: [], actions: [], busy: false, ui: null };
    var session = walkSession;
    var camInput = el('input', { class: 'lcdHiddenInput lcdWalkCamInput', type: 'file', accept: 'image/*', capture: 'environment', 'aria-label': 'Take bay photo' });
    var picker = el('input', { class: 'lcdHiddenInput lcdWalkPickInput', type: 'file', accept: 'image/*', multiple: !singleTarget, 'aria-label': singleTarget ? 'Choose a photo' : 'Choose aisle photos in order' });
    var progressText = el('b', { class: 'lcdWalkProgressText' });
    var progressBar = el('span', { class: 'lcdWalkProgressBar' });
    var targetName = el('b', { class: 'lcdWalkTargetName' });
    var targetCategory = el('small', { class: 'lcdWalkTargetCategory' });
    var preview = el('img', { class: 'lcdWalkLastShot', alt: 'Last bay photo' }); preview.style.display = 'none';
    var hint = el('p', { class: 'lcdSmall lcdWalkHint', role: 'status', 'aria-live': 'polite', text: 'Hold the phone upright. In the camera, tap 0.5x to fit the whole bay, then take the photo.' });
    var strip = el('div', { class: 'lcdWalkShotStrip', 'aria-label': 'Captured photos' });
    var shutter = btn(WALK_SHOT_LABEL, 'camera', function () { if (!session.busy) camInput.click(); }, 'lcdPrimary lcdWalkNativeShot', { 'aria-label': WALK_SHOT_LABEL });
    var choose = btn(singleTarget ? 'Choose a photo' : 'Choose photos in order', 'image', function () { picker.click(); }, 'lcdGhost lcdWalkChoose');
    var undo = btn('Undo last', 'back', walkUndo, 'lcdGhost lcdWalkUndo');
    var skip = btn('Skip bay', 'target', walkSkip, 'lcdGhost lcdWalkSkip');
    var finish = btn('Finish & upload', 'upload', function () { walkFinishCapture(false); }, 'lcdPrimary lcdWalkFinish');
    walkModal = el('section', { class: 'lcdUi lcdWalkOverlay lcdWalkCamera lcdWalkNative' + (singleTarget ? ' lcdWalkSingle' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': singleTarget ? 'Bay camera' : 'Walk aisle camera' },
      el('header', { class: 'lcdWalkCameraHead' }, el('button', { type: 'button', class: 'lcdIconBtn lcdWalkExit', 'aria-label': 'End capture pass', onclick: walkRequestClose }, icon('x')), el('div', { class: 'lcdWalkProgress' }, progressText, el('span', { class: 'lcdWalkProgressTrack' }, progressBar)), el('span', { class: 'lcdWalkShotCount' })),
      el('div', { class: 'lcdWalkView' }, preview, el('div', { class: 'lcdWalkTargetPill' }, targetName, targetCategory), hint),
      strip,
      el('div', { class: 'lcdWalkNativeMain' }, shutter),
      el('footer', { class: 'lcdWalkCameraFoot' }, undo, skip, choose, finish), camInput, picker);
    session.ui = { progressText: progressText, progressBar: progressBar, shotCount: walkModal.querySelector('.lcdWalkShotCount'), targetName: targetName, targetCategory: targetCategory, preview: preview, hint: hint, strip: strip, shutter: shutter, choose: choose, undo: undo, skip: skip, finish: finish, camInput: camInput, picker: picker };
    camInput.addEventListener('change', function () { var f = camInput.files && camInput.files[0]; camInput.value = ''; if (f) walkTakePhoto(session, f); });
    picker.addEventListener('change', function () { var files = Array.prototype.slice.call(picker.files || []); picker.value = ''; if (!files.length) return; if (singleTarget) walkTakePhoto(session, files[0]); else walkStageFileBatch(files, groupKey, layer, reverse, walkSession); });
    if (singleTarget) { undo.style.display = 'none'; skip.style.display = 'none'; finish.style.display = 'none'; strip.style.display = 'none'; }
    document.body.appendChild(walkModal); window.LCD_MODAL.set('walkCapture', true); walkUpdateCamera();
    setTimeout(function () { if (walkSession === session) shutter.focus(); }, 0);
  }
  function walkTakePhoto(session, raw) { // a photo came back from the camera (or the picker in single mode): upright it, show it, stage it for the current bay
    var ui = session && session.ui, target = session && session.targets[session.index];
    if (!session || walkSession !== session || !ui || !target || session.busy) return Promise.resolve(null);
    if (!/^image\//i.test(raw.type || 'image/') || raw.size > 40 * 1024 * 1024) { ui.hint.textContent = 'That file is not a usable photo (images up to 40 MB). Try again.'; return Promise.resolve(null); }
    session.busy = true; ui.hint.textContent = 'Saving ' + target.id + '…'; walkUpdateCamera();
    return walkNormalizePhoto(raw, target.id).catch(function (e) { console.warn('Photo kept as taken (could not normalise):', e); return { file: raw, width: 0, height: 0, landscape: false }; }).then(function (shot) {
      if (walkSession !== session) return null;
      session.busy = false; session.lastShot = { width: shot.width, height: shot.height, landscape: shot.landscape, name: shot.file.name, size: shot.file.size };
      if (session.singlePhotoId) { walkCloseOverlay(); quickUpload(session.singlePhotoId, shot.file); return shot; }
      var entry = walkStageFile(shot.file, target, session);
      if (!entry) { ui.hint.textContent = 'This bay photo could not be staged. Try again.'; walkUpdateCamera(); return null; }
      ui.preview.src = entry.url; ui.preview.style.display = '';
      session.index++; bulkState.note = session.entries.length + ' aisle photo' + (session.entries.length === 1 ? '' : 's') + ' captured.';
      ui.hint.textContent = shot.landscape ? 'That photo came out sideways (wider than tall). It is saved uncropped; hold the phone upright for the next bay, or Undo and retake.' : target.id + ' saved' + (shot.width ? ' (' + shot.width + '×' + shot.height + ')' : '') + '. Next bay ready.';
      walkUpdateCamera();
      if (session.index >= session.targets.length) walkFinishCapture(true);
      return shot;
    });
  }
  function walkUpdateCamera() {
    var session = walkSession, ui = session && session.ui;
    if (!ui) return;
    var total = session.targets.length, current = session.targets[session.index], complete = session.index >= total;
    ui.progressText.textContent = complete ? 'PASS COMPLETE' : (walkLabel(current).toUpperCase() + ' OF ' + total);
    ui.progressBar.style.width = (total ? Math.min(100, session.index / total * 100) : 0) + '%';
    ui.shotCount.textContent = session.entries.length + ' photo' + (session.entries.length === 1 ? '' : 's');
    ui.targetName.textContent = complete ? 'All bays captured' : current.id;
    ui.targetCategory.textContent = complete ? 'Starting upload…' : ((current.category || '') + ' · ' + (current.overstock ? 'Top stock' : 'Selling shelves'));
    ui.shutter.disabled = session.busy || complete;
    ui.choose.disabled = session.busy || complete;
    ui.undo.disabled = session.busy || !session.actions.length;
    ui.skip.disabled = session.busy || complete;
    ui.finish.disabled = session.busy || !session.entries.length;
    ui.strip.textContent = '';
    session.entries.slice(-8).forEach(function (entry, i) { if (!entry.url) return; ui.strip.appendChild(el('div', { class: 'lcdWalkShotThumb', title: entry.targetId }, el('img', { src: entry.url, alt: 'Captured ' + entry.targetId }), el('small', { text: entry.targetId }))); });
  }
  if (typeof window !== 'undefined') window.LCD_WALK_CAMERA_TEST = { normalize: function (f) { return walkNormalizePhoto(f, 'test'); }, open: function (t) { walkBeginCamera(null, null, false, t); }, openWalk: function (g, l) { walkBeginCamera(g, l, false); }, session: function () { return walkSession; }, label: WALK_SHOT_LABEL };
  function walkSkip() {
    var session = walkSession;
    if (!session || session.busy || session.index >= session.targets.length) return;
    var skipped = session.targets[session.index]; session.actions.push({ type: 'skip', targetIndex: session.index }); session.index++;
    if (bulkState.assignmentId) bulkPatchAssignment({ skipIds: [skipped.id] }).catch(function () {});
    bulkState.note = 'Skipped ' + walkLabel(skipped) + (bulkState.assignmentId ? ' · marked for follow-up.' : '.') ;
    walkUpdateCamera(); if (session.index >= session.targets.length) walkFinishCapture(true);
  }
  function walkUndo() {
    var session = walkSession;
    if (!session || session.busy || !session.actions.length) return;
    var action = session.actions.pop(); session.index = action.targetIndex;
    if (action.type === 'shot') {
      if (action.entry.url) URL.revokeObjectURL(action.entry.url);
      bulkState.items = bulkState.items.filter(function (x) { return x !== action.entry; });
      session.entries = session.entries.filter(function (x) { return x !== action.entry; });
      bulkDeleteDraft(action.entry).catch(function (e) { console.warn('Undone capture draft could not be removed:', e); });
      if (action.previous) bulkAssign(action.previous, action.entry.targetId, true);
    } else if (action.type === 'skip' && bulkState.assignmentId) bulkPatchAssignment({ unskipIds: [session.targets[action.targetIndex].id] }).catch(function () {});
    bulkState.note = 'Last step undone. ' + walkLabel(session.targets[session.index]) + ' is ready.'; walkUpdateCamera();
  }
  async function walkFinishCapture() {
    var session = walkSession;
    if (!session) { walkCloseOverlay(); return; }
    var entries = session.entries.slice();
    walkSession = null; walkRemoveModal(); window.LCD_MODAL.set('walkCapture', false);
    if (!entries.length) { bulkState.note = 'No photos captured. The bay board is ready for another pass.'; bulkPaint(); return; }
    bulkState.note = 'Saving ' + entries.length + ' recovery draft' + (entries.length === 1 ? '' : 's') + '…'; bulkPaint();
    try { await Promise.all(entries.map(bulkPersistEntry)); }
    catch (e) { bulkState.note = 'Some capture drafts could not be saved on this device. Publishing the photos now; keep this page open until each bay is confirmed.'; bulkPaint(); }
    if (bulkState.assignmentId) await bulkAssignmentPatchQueue;
    if (!bulkState.note || bulkState.note.indexOf('Some capture drafts') !== 0) bulkState.note = 'Captured ' + entries.length + ' photo' + (entries.length === 1 ? '' : 's') + '. Publishing them to their bays…';
    bulkPaint(); await bulkStartPublish(entries);
  }
  function bulkPrepareEntry(entry) {
    if (entry.out) return Promise.resolve(entry.out);
    if (!entry.file || !entry.targetId || !bulkTargetMap[entry.targetId]) return Promise.reject(new Error('Place this photo on a mapped gondola bay first.'));
    return loadImage(entry.file).then(function (im) {
      return quickFrameBlob(im).then(function (frame) {
        return originalBlob(im, frame.blob.size).then(function (original) {
          var info = BI().info(entry.targetId), ow = original ? original.w : srcW(im), oh = original ? original.h : srcH(im), orig = original ? (LOCAL ? original.blob : original) : null;
          entry.out = { id: entry.targetId, info: info, blob: frame.blob, width: frame.width, height: frame.height, fit: 'cover', edit: { fit: 'fit', ow: ow, oh: oh, shelves: false }, original: orig, keepOriginal: true };
          return entry.out;
        });
      }).finally(function () { if (im._lcdObjectUrl) URL.revokeObjectURL(im._lcdObjectUrl); });
    });
  }
  function bulkRetryEntry(entry) {
    if (bulkState.running || !entry || !entry.targetId) return;
    if (entry.error && entry.error.kind === 'conflict' && !confirm('Another editor changed ' + entry.targetId + '. Replace their newer photo? Their photo will stay in History.')) return;
    entry.status = 'ready'; entry.error = null;
    if (entry.out) entry.out.bulkFailure = null;
    bulkPersistEntryQuietly(entry);
    bulkState.note = 'Retrying ' + entry.targetId + '…'; bulkPaint(); bulkStartPublish([entry]);
  }
  async function bulkStartPublish(only) {
    if (bulkState.running) return;
    var queue = (only ? only.slice() : bulkState.items.filter(function (x) { return x.targetId && (x.status === 'ready' || (x.status === 'error' && (!x.error || x.error.kind !== 'conflict'))); })).filter(function (x) { return x.targetId && x.status !== 'published'; });
    if (!queue.length) { bulkState.note = 'Place at least one photo on the gondola face before publishing.'; bulkPaint(); return; }
    bulkState.running = true; bulkState.cancelAfterGroup = false; bulkState.cooldownUntil = 0; bulkState.runTotal = queue.length; bulkState.runDone = 0; bulkState.note = 'Checking current bay assignments…'; bulkPaint();
    if (!LOCAL) await refresh(true);
    while (queue.length && !bulkState.cancelAfterGroup) {
      var group = queue.splice(0, 4), prepared = [];
      for (var i = 0; i < group.length; i++) {
        var entry = group[i];
        if (entry.status === 'published') { bulkState.runDone++; continue; }
        entry.status = 'preparing'; entry.error = null; bulkPersistEntryQuietly(entry); bulkState.note = 'Preparing ' + (bulkState.runDone + 1) + ' of ' + bulkState.runTotal + '…'; bulkPaint();
        try { await bulkPrepareEntry(entry); entry.status = 'uploading'; prepared.push(entry); }
        catch (e) { entry.status = 'error'; entry.error = { kind: 'prepare', message: e && e.message || 'This image could not be prepared.' }; bulkState.runDone++; }
        bulkPersistEntryQuietly(entry);
        bulkPaint();
      }
      if (prepared.length) {
        bulkState.note = 'Publishing ' + prepared.length + ' bay photo' + (prepared.length === 1 ? '' : 's') + '…'; bulkPaint();
        var results = await Promise.all(prepared.map(function (entry) { return publish(entry.out, '', { bulk: true, quickPhoto: true }).then(function (ok) { return { entry: entry, ok: ok }; }); }));
        results.forEach(function (result) {
          var entry = result.entry; bulkState.runDone++;
          if (result.ok) { entry.status = 'published'; entry.error = null; bulkDeleteDraft(entry).catch(function (e) { console.warn('Published bay photo draft could not be cleared:', e); }); if (entry.url) URL.revokeObjectURL(entry.url); entry.url = null; entry.file = null; entry.out = null; }
          else { entry.status = 'error'; entry.error = entry.out && entry.out.bulkFailure || { kind: 'upload', message: 'Could not publish this photo.' }; bulkPersistEntryQuietly(entry); }
        });
        bulkPaint();
      }
    }
    bulkState.running = false; bulkState.cooldownUntil = 0;
    if (bulkState.cancelAfterGroup) bulkState.note = 'Publishing paused. The remaining photos are still staged.';
    else if (bulkState.items.length && !bulkReadyCount() && !bulkState.items.some(function (x) { return x.status === 'error'; })) bulkState.note = bulkState.items.some(function (x) { return !x.targetId && x.file; }) ? 'All placed photos are published. Unassigned photos remain in the tray.' : 'All staged photos are published and updated in the simulator.';
    else if (!bulkState.note) bulkState.note = 'Publishing finished. Review any photos marked Needs attention.';
    bulkPaint();
  }
  function openMenu() {
    if (card && !pv) closeCard();
    var owner = isOwner(), openAccess = !LOCAL, name = S.me ? (S.me.displayName || S.me.username) : 'Local dev';
    var extraControls = document.body.classList.contains('mobile');
    var simulatorRows = [item('Photo Drop Box', 'image', function () { closePanel(); openPhotoInbox(); }), item('Settings', 'gear', function () {
      closePanel();
      if (document.body.classList.contains('mobile')) { S.moreOpen(); return; }
      if (document.body.classList.contains('hudHidden')) { var direct = document.getElementById('oSet'); if (direct) direct.click(); return; }
      var t = document.getElementById('oToggle'); if (t) { document.body.classList.add('lcdOptsOpen'); t.click(); }
    })];
    if ((LOCAL || (window.LCD_WORLD_BASE && isOwner())) && !isTouch && !extraControls) simulatorRows.push(item('Creative Mode (K)', 'gear', function () {
      closePanel(); var editor = window.LCD_EDITOR;
      if (editor && editor.enter) setTimeout(function () { editor.enter(); }, 30);
      else toast('Creative Mode is still loading. Try again in a moment.', '', 3000);
    }, null, true));
    if (S.updateReady) simulatorRows.push(item('Refresh app cache', 'refresh', updateAppNow));
    if (extraControls) simulatorRows.push(item(document.body.classList.contains('lcdMore') ? 'Hide extra controls' : 'Show extra controls', 'sliders', function () {
      closePanel(); document.body.classList.toggle('lcdMore');
      try { localStorage.setItem('lcdMoreControls', document.body.classList.contains('lcdMore') ? '1' : '0'); } catch (e) {}
    }));
    if (extraControls) simulatorRows.push(item(document.body.classList.contains('lcdFlyControl') ? 'Hide Fly control' : 'Show Fly control', 'sliders', function () {
      closePanel(); var visible = document.body.classList.toggle('lcdFlyControl');
      try { localStorage.setItem('lcdMobileFlyControl', visible ? '1' : '0'); } catch (e) {}
    }));
    var accountRows = [];
    if (!isTouch) accountRows.push(el('div', { class: 'lcdWho' }, el('span', { class: 'lcdAvatar', text: (name || '?').slice(0, 1).toUpperCase() }), el('div', null,
      el('b', { text: name }), el('span', { text: LOCAL ? 'Local development · photos stay in this browser' : 'Open access · shared edits are public' }))));
    if (S.me && !LOCAL) accountRows.push(item(owner ? 'Team assignments' : 'My assignments', 'users', function () { closePanel(); workAssignments(); }, null, true));
    if (S.me && !LOCAL) accountRows.push(item('Photo age', 'history', photoAge, null, true));
    if (owner && !LOCAL) accountRows.push(item('Change history', 'history', function () { history({}); }, null, true));
    if (!LOCAL) accountRows.push(item('Install app', 'install', installHelp, null, true));
    var advancedRows = [];
    if (LOCAL || owner) advancedRows.push(el('label', { class: 'lcdCheck' }, el('input', { type: 'checkbox', checked: advanced(), onchange: function (e) { localStorage.setItem('lcdAdvancedIds', e.target.checked ? '1' : '0'); if (card) renderCard(); } }), el('span', { text: 'Show technical bay IDs' })));
    if (owner && !LOCAL) advancedRows.push(item('Photo history retention', 'history', function () { retention(true); }, null, true));
    var role = LOCAL ? 'Local development' : 'Open access';
    var content = el('div', { class: 'lcdCol lcdMenuGroups' }, menuSection('Simulator', simulatorRows), menuSection(openAccess ? 'Open access' : 'Local session', accountRows), menuDisclosure('Advanced', advancedRows));
    openPanel('Menu', content, null, isTouch ? name + ' · ' + role : null);
    S.moreOpen = function () {
      var fire = function (id) { var b = document.getElementById(id); if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); };
      var stay = { mWide: 1, mLow: 1, mSound: 1 };
      var rows = Array.prototype.slice.call(document.querySelectorAll('#mviews button')).filter(function (b) { return b.style.display !== 'none' && b.id !== 'mInventory'; }).map(function (b) {
        return item(b.textContent + (b.classList.contains('on') && /^m(Wide|Plan|Top)$/.test(b.id) ? ' ✓' : ''), b.id === 'mSound' ? 'sliders' : (b.id === 'mSet' || b.id === 'mLow' ? 'gear' : 'target'), function () {
          if (stay[b.id]) { fire(b.id); S.moreOpen(); } else { closePanel(); setTimeout(function () { fire(b.id); }, 30); }
        });
      });
      rows.push(item('Refresh app cache', 'refresh', updateAppNow));
      openPanel('Settings', el.apply(null, ['div', { class: 'lcdCol' }].concat(rows)), openMenu, 'Views, quality, movement and sound');
    };
    S.advOpen = function () { openPanel('Advanced', el.apply(null, ['div', { class: 'lcdCol' }].concat(advancedRows)), openMenu); };
  }
  function installHelp() {
    var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    var ua = navigator.userAgent, ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var lines = [];
    if (standalone) lines.push('You\u2019re already using the installed app.');
    else if (S.installEvt) lines.push('Your browser can install this app directly.');
    else if (ios) lines.push('iPhone / iPad (Safari): tap Share, then \u201cAdd to Home Screen\u201d. The Depot works without an account.');
    else if (/Android/.test(ua)) lines.push('Android (Chrome): open the \u22ee menu and choose \u201cInstall app\u201d or \u201cAdd to Home screen\u201d.');
    else lines.push('Chrome or Edge on a computer: click the install icon at the right of the address bar.');
    if (!window.isSecureContext) lines.push('Installing needs a secure https:// address; it isn\u2019t available on a plain http:// address on your Wi-Fi.');
    var box = el('div', { class: 'lcdCol' }); lines.forEach(function (t) { box.appendChild(el('p', { class: 'lcdP', text: t })); });
    if (S.installEvt) box.appendChild(btn('Install', 'install', function () { S.installEvt.prompt(); S.installEvt.userChoice.finally(function () { S.installEvt = null; closePanel(); }); }, 'lcdPrimary'));
    openPanel('Install app', box, openMenu);
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); S.installEvt = e; });

  function workAssignments() {
    if (LOCAL) return;
    var owner = isOwner(), box = el('div', { class: 'lcdCol lcdWorkAssignments' }, el('p', { class: 'lcdSmall', text: 'Loading assignments…' }));
    openPanel(owner ? 'Team assignments' : 'My assignments', box, openMenu, owner ? 'Assign and coordinate store photo updates' : 'Your assigned fixture faces and any follow-up bays');
    function load() {
      box.textContent = '';
      box.appendChild(el('p', { class: 'lcdSmall', text: 'Loading assignments…' }));
      api('/api/work/assignments').then(function (data) {
        return bulkFlushAssignmentChanges(data).then(function (changed) { if (!changed) return render(data); return api('/api/work/assignments').then(render); });
      }, function (e) { box.textContent = e.message; });
    }
    function render(data) {
      box.textContent = '';
      if (owner) {
        var groups = bulkIndexTargets(), memberSelect = el('select', { class: 'lcdInput', 'aria-label': 'Assign to anyone using the Depot' }, el('option', { value: '', text: 'Choose who it is for' }));
        (data.members || []).forEach(function (m) { memberSelect.appendChild(el('option', { value: m.id, text: m.name })); });
        var groupSelect = el('select', { class: 'lcdInput', 'aria-label': 'Fixture face' });
        groups.forEach(function (g) { groupSelect.appendChild(el('option', { value: g.key, text: bulkGroupLabel(g) })); });
        var layerSelect = el('select', { class: 'lcdInput', 'aria-label': 'Image layer' }, el('option', { value: 'selling', text: 'Selling shelves' }), el('option', { value: 'overstock', text: 'Top stock' }));
        var titleInput = el('input', { class: 'lcdInput', type: 'text', maxlength: '100', placeholder: 'Optional task name', 'aria-label': 'Task name' });
        var targetSummary = el('p', { class: 'lcdSmall lcdWorkSummary' });
        var createStatus = el('p', { class: 'lcdSmall', role: 'status', 'aria-live': 'polite' });
        var createButton = btn('Create assignment', 'users', function () {
          var group = groups.find(function (g) { return g.key === groupSelect.value; });
          var targetIds = group ? group.slots.filter(function (s) { return s.whole && (layerSelect.value === 'overstock' ? s.overstock : !s.overstock); }).map(function (s) { return s.id; }) : [];
          if (!group || targetIds.length < 2 || !memberSelect.value) return;
          createButton.disabled = true; createStatus.textContent = 'Saving assignment…';
          api('/api/admin/work/assignments', { method: 'POST', json: { revision: data.revision, title: titleInput.value, assigneeId: memberSelect.value, fixtureId: group.fixtureId, fixtureType: group.fixtureType, aisle: group.aisle, face: group.face, layer: layerSelect.value, targetIds: targetIds } }).then(function () {
            createStatus.textContent = 'Assignment created. Everyone using the Depot can see it.'; load();
          }, function (e) { createStatus.textContent = e.message; createButton.disabled = false; });
        }, 'lcdPrimary');
        function updateCreateSummary() {
          var group = groups.find(function (g) { return g.key === groupSelect.value; });
          var count = group ? group.slots.filter(function (s) { return s.whole && (layerSelect.value === 'overstock' ? s.overstock : !s.overstock); }).length : 0;
          targetSummary.textContent = count ? bulkGroupLabel(group) + ' · ' + count + ' bays in blueprint order. Anyone can publish the photos.' : 'No multi-bay face is available for this layer.';
          createButton.disabled = !count || !memberSelect.value;
        }
        [groupSelect, layerSelect, memberSelect].forEach(function (control) { control.addEventListener('change', updateCreateSummary); });
        box.appendChild(el('section', { class: 'lcdWorkCreate' }, el('h3', { text: 'New assignment' }, el('span', { class: 'lcdSmall', text: 'Open access' })),
          el('label', { class: 'lcdField' }, el('span', { text: 'Person or everyone' }), memberSelect),
          el('label', { class: 'lcdField' }, el('span', { text: 'Fixture face' }), groupSelect),
          el('label', { class: 'lcdField' }, el('span', { text: 'Image layer' }), layerSelect),
          el('label', { class: 'lcdField' }, el('span', { text: 'Task name' }), titleInput), targetSummary, createButton, createStatus));
        if (!(data.members || []).length) { createButton.disabled = true; createStatus.textContent = 'No people are available to assign. Photos can still be added through the Photo Drop Box.'; }
        updateCreateSummary();
      }
      var tasks = data.assignments || [];
      box.appendChild(el('div', { class: 'lcdWorkListHead' }, el('h3', { text: owner ? 'All assignments' : 'Assigned to you' }), el('button', { type: 'button', class: 'lcdTextBtn', text: 'Refresh', onclick: load })));
      if (!tasks.length) { box.appendChild(el('p', { class: 'lcdSmall lcdWorkEmpty', text: owner ? 'No assignments yet. Create a task for anyone using the Depot.' : 'No photo tasks are assigned to you right now.' })); return; }
      tasks.forEach(function (task) {
        var progress = task.progress || { total: task.targetIds.length, done: 0, needsFollowUp: 0 }, status = task.status === 'needs_follow_up' ? 'Needs follow-up' : task.status === 'complete' ? 'Complete' : task.status === 'resolved' ? 'Resolved by owner' : 'In progress';
        var assignee = owner && (data.members || []).find(function (m) { return m.id === task.assigneeId; });
        var subtitle = bulkGroupLabel({ aisle: task.aisle, face: task.face, fixtureId: task.fixtureId, fixtureType: task.fixtureType }) + ' · ' + (task.layer === 'overstock' ? 'Top stock' : task.layer === 'both' ? 'Both layers' : 'Selling shelves') + (assignee ? ' · ' + assignee.name : '');
        var row = el('article', { class: 'lcdWorkTask' + (task.status === 'needs_follow_up' ? ' isFollowup' : '') },
          el('div', { class: 'lcdWorkTaskMain' }, el('div', null, el('b', { text: task.title }), el('span', { class: 'lcdSmall', text: subtitle }), el('span', { class: 'lcdSmall', text: progress.done + ' of ' + progress.total + ' bays updated' + (progress.needsFollowUp ? ' · ' + progress.needsFollowUp + ' need follow-up' : '') })), el('span', { class: 'lcdWorkStatus ' + task.status, text: status })),
          el('div', { class: 'lcdWorkTaskActions' },
            btn('Open face', 'grid', function () { openWorkTask(task, false); }, 'lcdGhost lcdSm'),
            btn('Start capture', 'camera', function () { openWorkTask(task, true); }, 'lcdPrimary lcdSm')));
        if (owner && (data.members || []).length && task.status !== 'resolved') {
          var reassign = el('select', { class: 'lcdInput lcdWorkReassign', 'aria-label': 'Reassign ' + task.title });
          if (!(data.members || []).some(function (m) { return m.id === task.assigneeId; })) reassign.appendChild(el('option', { value: task.assigneeId, text: 'Current assignee unavailable' }));
          data.members.forEach(function (m) { reassign.appendChild(el('option', { value: m.id, text: m.name })); }); reassign.value = task.assigneeId;
          row.appendChild(el('div', { class: 'lcdWorkTaskManage' }, reassign, btn('Reassign', 'users', function () { updateTask(task, { assigneeId: reassign.value }); }, 'lcdGhost lcdSm')));
        }
        if (owner && task.status === 'resolved') row.appendChild(btn('Reopen task', 'refresh', function () { updateTask(task, { reopen: true }); }, 'lcdGhost lcdSm'));
        else if (owner) row.appendChild(btn(task.status === 'needs_follow_up' ? 'Resolve follow-up' : 'Resolve task', 'check', function () { if (confirm('Resolve this assignment without capturing every bay?')) updateTask(task, { resolve: true }); }, 'lcdGhost lcdSm'));
        box.appendChild(row);
      });
    }
    function updateTask(task, change) {
      api('/api/work/assignments/' + encodeURIComponent(task.id), { method: 'PATCH', json: Object.assign({ revision: task.revision }, change) }).then(load, function (e) { toast(e.message, 'err'); if (e.status === 409) load(); });
    }
    load();
  }
  function openWorkTask(task, startCapture) {
    var groups = bulkUi ? bulkUi.groups : bulkIndexTargets(), group = groups.find(function (g) { return g.fixtureId === task.fixtureId && g.face === task.face; });
    if (!group) { toast('This assigned fixture face is no longer mapped in the simulator.', 'err', 5000); return; }
    bulkState.groupKey = group.key; bulkState.walkOriginGroup = ''; bulkState.walkReverse = false; bulkState.layer = task.layer === 'overstock' ? 'overstock' : 'selling';
    bulkState.assignmentId = task.id; bulkState.assignmentRevision = task.revision; bulkState.preserveAssignmentContext = true;
    closePanel(); openBulkBoard();
    if (startCapture) openWalkSetup();
  }
  function retention(fromAdv) {
    var box = el('div', { class: 'lcdCol' }, el('p', { class: 'lcdSmall', text: 'Loading\u2026' }));
    openPanel(isTouch ? 'History retention' : 'Photo history retention', box, isTouch && fromAdv && S.advOpen ? S.advOpen : openMenu);
    api('/api/admin/settings').then(function (d) {
      box.textContent = '';
      var n = el('input', { class: 'lcdInput', type: 'number', min: d.limits.minRetain, max: d.limits.maxRetain, value: d.settings.retainVersions, 'aria-label': 'Versions to keep per bay' });
      var msg = el('p', { class: 'lcdSmall' });
      box.appendChild(el('p', { class: 'lcdP', text: 'Keep this many earlier photos for each bay. Older ones are removed only when someone publishes to that bay or when you press \u201cClean up now\u201d. The current photo is never removed, and removed photos can still be recovered for ' + d.limits.graceDays + ' days.' }));
      box.appendChild(el('label', { class: 'lcdField' }, el('span', { text: 'Versions to keep per bay' }), n));
      box.appendChild(el('div', { class: 'lcdRow2' },
        btn('Save', 'check', function () { api('/api/admin/settings', { method: 'POST', json: { retainVersions: +n.value } }).then(function () { toast('Saved.', 'ok'); }, function (e) { toast(e.message, 'err'); }); }, 'lcdPrimary'),
        btn('Clean up now', 'trash', function () {
          api('/api/admin/retention', { method: 'POST', json: { dryRun: true } }).then(function (r) {
            if (!r.wouldRemove) { msg.textContent = 'Nothing to clean up.'; return; }
            if (confirm('Remove ' + r.wouldRemove + ' old photo version(s) beyond the newest ' + r.retainVersions + ' per bay? Current photos are kept.'))
              api('/api/admin/retention', { method: 'POST', json: { dryRun: false, expect: r.wouldRemove } }).then(function (x) { msg.textContent = 'Removed ' + x.removed + ' old version(s).'; }, function (e) { toast(e.message, 'err'); });
          }, function (e) { toast(e.message, 'err'); });
        }, 'lcdGhost')));
      box.appendChild(msg);
    }, function (e) { box.textContent = e.message; });
  }
  function history(filter) {
    var box = el('div', { class: 'lcdCol' }, el('p', { class: 'lcdSmall', text: 'Loading\u2026' }));
    var bayIn = el('input', { class: 'lcdInput', placeholder: 'Bay, e.g. G1-W-B01-ALL', value: filter.bay || '' }), userSel = el('select', { class: 'lcdInput' }, el('option', { value: '', text: 'Everyone' }));
    var go = function () { history({ bay: bayIn.value.trim(), user: userSel.value }); };
    bayIn.addEventListener('change', go); userSel.addEventListener('change', go);
    openPanel('Change history', el('div', { class: 'lcdCol' }, el('div', { class: 'lcdRow2' }, bayIn, userSel), box), openMenu);
    var q = new URLSearchParams(); if (filter.bay) q.set('bay', filter.bay); if (filter.user) q.set('user', filter.user);
    api('/api/admin/audit?' + q).then(function (d) {
      d.users.forEach(function (u) { userSel.appendChild(el('option', { value: u.id, text: u.name, selected: u.id === filter.user })); });
      box.textContent = '';
      if (!d.audit.length) box.appendChild(el('p', { class: 'lcdSmall', text: 'Nothing yet.' }));
      var labels = { 'bay.upload': 'published a photo', 'bay.restore': 'restored an earlier photo', 'bay.revert-to-builtin': 'removed the shared photo', 'photo-inbox.upload': 'added a photo to the drop box', 'photo-inbox.note': 'updated a drop box note', 'photo-inbox.assign': 'sorted a drop box photo', 'photo-inbox.delete': 'removed a drop box photo', 'auth.login': 'signed in', 'auth.signup': 'created an account', 'auth.google': 'signed in with Google', 'account.signup': 'created an account', 'account.auto-approve': 'activated their account', 'account.request': 'requested access', 'account.approve': 'approved', 'account.reject': 'rejected', 'account.revoke': 'revoked', 'account.delete': 'deleted', 'account.owner-setup': 'owner account created', 'settings.update': 'changed settings', 'retention.prune': 'cleaned up old photos' };
      d.audit.forEach(function (a) {
        box.appendChild(el('div', { class: 'lcdAudit' },
          el('div', null, el('b', { text: (a.actorName || '?') + ' ' + (labels[a.action] || a.action) + (a.targetName ? ' ' + a.targetName : '') }), el('span', { text: when(a.at) + (a.bayId ? ' \u00b7 ' + a.bayId : '') })),
          a.bayId ? el('div', { class: 'lcdThumbs' },
            a.previousUrl ? el('img', { src: a.previousUrl, alt: 'before', loading: 'lazy' }) : el('i', { text: 'original' }), el('span', { text: '\u2192' }),
            a.newUrl ? el('img', { src: a.newUrl, alt: 'after', loading: 'lazy' }) : el('i', { text: 'original' })) : null,
          a.bayId ? el('div', { class: 'lcdAuditActions' },
            a.newVersion ? btn('Restore', null, function () { api('/api/bays/' + encodeURIComponent(a.bayId) + '/versions').then(function (v) { return restore(a.bayId, a.newVersion, v.rev); }); }, 'lcdGhost lcdSm') : null,
            btn('Restore Original Placeholder', null, function (e) { restorePlaceholder(a.bayId, e.currentTarget, S.revs[a.bayId] || 0); }, 'lcdGhost lcdDanger lcdSm', { disabled: !S.current[a.bayId] })) : null));
      });
    }, function (e) { box.textContent = e.message; });
  }

  // Give every visitor a store-wide view of the age and uploader of each
  // currently assigned photo. The saved upload time is a review cue, not a capture
  // date or an automatic replacement deadline. Older versions remain in each bay's
  // existing History panel.
  function photoAge() {
    var search = el('input', { class: 'lcdInput', type: 'search', placeholder: 'Find a bay or uploader', 'aria-label': 'Find a bay or uploader' });
    var summary = el('p', { class: 'lcdSmall lcdPhotoAgeSummary', text: 'Loading current photo dates…' });
    var rows = el('div', { class: 'lcdCol lcdPhotoAgeRows' });
    var body = el('div', { class: 'lcdCol lcdPhotoAge' }, summary, search, rows);
    openPanel('Photo age', body, openMenu, 'Current photos · oldest first');
    var entries = [];
    function draw() {
      if (!rows.isConnected) return;
      var q = search.value.trim().toLocaleLowerCase();
      var visible = entries.filter(function (entry) {
        return !q || (entry.id + ' ' + entry.version.uploadedBy + ' ' + entry.location).toLocaleLowerCase().indexOf(q) >= 0;
      });
      rows.textContent = '';
      if (!visible.length) {
        rows.appendChild(el('p', { class: 'lcdSmall', text: entries.length ? 'No current photo matches that search.' : 'No uploaded bay photos are assigned yet.' }));
        return;
      }
      visible.forEach(function (entry) {
        var version = entry.version, stamp = Number(version.uploadedAt), validStamp = Number.isFinite(stamp) && stamp > 0;
        var days = validStamp ? Math.floor(Math.max(0, Date.now() - stamp) / 86400000) : null;
        var age = !validStamp ? 'Upload date unavailable' : days === 0 ? 'Uploaded today' : 'Uploaded ' + days + ' day' + (days === 1 ? '' : 's') + ' ago';
        var image = el('img', { src: version.url, alt: 'Current photo for ' + entry.id, loading: 'lazy', decoding: 'async' });
        var details = el('div', null,
          el('b', { text: entry.id }),
          el('span', { class: 'lcdPhotoAgeAge', text: age }),
          el('span', { text: validStamp ? 'Uploaded ' + when(stamp) : 'Upload date unavailable' }),
          el('span', { text: 'By ' + (version.uploadedBy || 'unknown uploader') }),
          entry.location ? el('span', { class: 'lcdPhotoAgeLocation', text: entry.location }) : null);
        rows.appendChild(el('div', { class: 'lcdVer lcdPhotoAgeRow', 'data-bay-id': entry.id, 'data-uploaded-at': validStamp ? String(stamp) : '' }, image, details,
          btn('Open bay', 'go', function () { closePanel(); openCard(entry.id); }, 'lcdGhost lcdSm', { 'aria-label': 'Open bay ' + entry.id })));
      });
    }
    search.addEventListener('input', draw);
    api('/api/bays?since=-1').then(function (data) {
      if (!body.isConnected) return;
      var assignments = Object.keys(data.shared || {}).map(function (id) { return { id: id, bay: data.shared[id] }; });
      var photos = assignments.filter(function (row) { return row.bay && row.bay.current; });
      var noPhoto = assignments.length - photos.length;
      entries = photos.map(function (row) {
        var info = BI() && BI().info(row.id);
        return { id: row.id, version: row.bay.current, location: info && info.whole ? locationText(info) : '' };
      }).sort(function (a, b) {
        var at = Number(a.version.uploadedAt), bt = Number(b.version.uploadedAt);
        at = Number.isFinite(at) && at > 0 ? at : -Infinity; bt = Number.isFinite(bt) && bt > 0 ? bt : -Infinity;
        return at - bt || a.id.localeCompare(b.id);
      });
      summary.textContent = photos.length + ' current photo' + (photos.length === 1 ? '' : 's') + ' · ' + noPhoto + ' tracked bay' + (noPhoto === 1 ? '' : 's') + ' without a shared photo. Dates show when the current version was uploaded, not necessarily when it was photographed.';
      draw();
    }, function (error) {
      if (!body.isConnected) return;
      summary.textContent = error.message || 'Could not load current photo dates.';
      handleAuthError(error);
    });
  }

  function updateAppNow() {
    if (appUpdatePending) return;
    if (navigator.onLine === false) { toast('Connect to the internet before refreshing app files.', 'err', 4500); return; }
    if (LOCAL) { toast('Local preview already uses this checkout’s app files.', 'ok', 4500); return; }
    appUpdatePending = true;
    toast('Refreshing the app cache…', '', 5000);
    var update = Promise.resolve(true);
    try {
      if ('caches' in window && caches.keys) {
        update = caches.keys().then(function (names) {
          return Promise.all(names.filter(function (name) { return name.indexOf('lcd-shell-') === 0; }).map(function (name) { return caches.delete(name); }));
        }).then(function () { return true; });
      }
      if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistration) {
        update = update.then(function () {
          return navigator.serviceWorker.getRegistration().then(function (registration) {
            if (!registration || !registration.update) return true;
            return registration.update().then(function () {
              if (registration.waiting) registration.waiting.postMessage('skipWaiting');
              return true;
            });
          });
        });
      }
    } catch (e) { update = Promise.resolve(false); }
    update = update.catch(function () { return false; });
    var updateTimeout = new Promise(function (resolve) { setTimeout(function () { resolve(false); }, 8000); });
    Promise.race([update, updateTimeout]).then(function (checked) {
      appUpdatePending = false;
      if (checked) toast('App cache refreshed. This page stayed put; new code loads the next time you open it.', 'ok', 6000);
      else toast('Could not refresh app files. Check your connection and try again.', 'err', 5000);
    });
  }

  function registerSW() {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    var hadController = !!navigator.serviceWorker.controller, refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController) { hadController = true; return; }
      S.updateReady = true;
      if (!refreshing) { refreshing = true; toast('New app files are ready. This page stays open; new code loads when you reopen it.', 'ok', 7000); }
    });
    navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).then(function (registration) {
      function check() { if (document.visibilityState === 'visible') registration.update().catch(function () {}); }
      window.addEventListener('focus', check);
      document.addEventListener('visibilitychange', check);
      window.setInterval(check, 60000);
      check();
    }).catch(function (e) { console.warn('SW', e); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.LCD_SHARED_UI = { state: S, toast: toast, openSheet: openCard, openCard: openCard, refresh: refresh, selectAt: selectAt, openEditor: openEditor, openBulkBoard: openBulkBoard, openBulkFace: openBulkFace, openPhotoInbox: openPhotoInbox, updateApp: updateAppNow, local: LOCAL, presetsReady: function () { if (S.selected && cardUi.hist && card) { var h = card.querySelector('.lcdHist'); if (h) loadHistory(S.selected, h); } } };
})();
