/* Loose Change Depot — optional sign-in for shared image editing and administration.
   The simulator is public; an approved account unlocks shared editing and owner tools. */
(function () {
  'use strict';
  function el(tag, attrs) {
    var e = document.createElement(tag), kids = Array.prototype.slice.call(arguments, 2);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    });
    kids.forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }

  // Classified request: real network failure vs timeout vs auth/session vs pending vs rate limit vs server/DB vs maintenance vs non-JSON (proxy page).
  function lcdFetch(path, opts, ms) {
    var ctl = window.AbortController ? new window.AbortController() : null, timer, timedOut = false;
    if (ctl) opts.signal = ctl.signal;
    var request = fetch(path, opts).then(function (r) {
      // Keep the deadline active until the response body is read. Mobile Safari can
      // receive headers, lose the network during a handoff, then reject body parsing.
      return r.text().then(function (body) {
        var ct = r.headers.get('content-type') || '';
        if (ct.indexOf('application/json') < 0) { var e0 = new Error(r.ok ? 'Unexpected response from the server (not JSON).' : 'The server returned an unexpected page (HTTP ' + r.status + ').'); e0.status = r.status; e0.kind = 'proxy'; throw e0; }
        var d; try { d = JSON.parse(body || '{}'); } catch (_) { var e1 = new Error('The sign-in server returned an unreadable response.'); e1.status = r.status; e1.kind = 'proxy'; throw e1; }
        if (r.ok) return d;
        var e = new Error(d.error || ('Request failed (HTTP ' + r.status + ')')); e.status = r.status; e.data = d; e.code = d.code;
        e.kind = r.status === 401 ? 'auth' : r.status === 403 ? 'forbidden' : r.status === 429 ? 'rate' : r.status === 503 ? 'maintenance' : r.status >= 500 ? 'server' : 'client';
        if (e.kind === 'rate') { var ra = +(r.headers.get('retry-after') || 0) || Math.ceil((d.retryAfter || 0) / 1000); if (ra) e.message += ' (wait about ' + (ra > 90 ? Math.ceil(ra / 60) + ' min' : ra + ' s') + ')'; }
        if (e.kind === 'server') e.message = 'Server problem \u2014 please try again.' + (d.ref ? ' Ref ' + d.ref : '');
        if (e.kind === 'maintenance') e.message = 'The store is under maintenance. Try again shortly.';
        throw e;
      });
    });
    var deadline = new Promise(function (_, reject) { timer = setTimeout(function () {
      timedOut = true; if (ctl) ctl.abort(); var e = new Error('The sign-in server took too long to answer.'); e.kind = 'timeout'; e.status = 0; reject(e);
    }, ms || 20000); });
    return Promise.race([request, deadline]).then(function (value) { clearTimeout(timer); return value; }, function (err) {
      clearTimeout(timer); if (err && err.kind) throw err;
      var e = new Error(timedOut || (err && err.name === 'AbortError') ? 'The sign-in server took too long to answer. Check your connection and retry.' : 'The connection to the sign-in server was interrupted. Check your connection and retry.');
      e.kind = timedOut || (err && err.name === 'AbortError') ? 'timeout' : 'network'; e.status = 0; throw e;
    });
  }
  function errDetail(e) { return 'Details: ' + (e.kind || 'error') + (e.status ? ' \u00b7 HTTP ' + e.status : '') + (e.code ? ' \u00b7 ' + e.code : '') + (e.data && e.data.ref ? ' \u00b7 ref ' + e.data.ref : ''); }
  function api(path, json, ms) {
    return lcdFetch(path, { method: json ? 'POST' : 'GET', credentials: 'same-origin', cache: 'no-store',
      headers: json ? { 'Content-Type': 'application/json', 'X-LCD-CSRF': 'anon' } : {}, body: json ? JSON.stringify(json) : undefined }, ms);
  }
  // Remove any private data a previous session may have left in this browser's caches.
  function wipe() { try { if (window.caches) caches.keys().then(function (ks) { ks.forEach(function (k) { if (k.indexOf('lcd-shell-') !== 0) caches.delete(k); }); }); } catch (e) {} }
  var gate, providers = { google: false, password: true };
  var G_LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.6 28.6A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.6l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.7l8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.2-13.4-9.9l-8 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
  var NOTES = {
    signedout: ['Signed out.', 0], ended: ['Your session ended. Please sign in again.', 0], access: ['This account doesn\u2019t have access. Contact the store owner.', 1],
    'login-failed': ['Wrong username or password.', 1], 'login-pending': ['This account is waiting for the store owner\u2019s approval.', 1],
    'login-access': ['This account does not have access. Contact the store owner.', 1], 'login-rate': ['Too many sign-in attempts. Wait a few minutes before trying again.', 1],
    'login-security': ['The sign-in request could not be verified. Reload this page and try again.', 1], 'login-server': ['The sign-in service could not complete the request. Try again shortly.', 1],
    pending: ['Request received. The store owner approves every account \u2014 you can come back and continue with Google once you\u2019re approved.', 0],
    'google-failed': ['Google sign-in didn\u2019t complete. Please try again.', 1], 'google-cancelled': ['Google sign-in was cancelled.', 0]
  };
  function show(mode, noteKey) {
    if (gate) gate.remove();
    var n = NOTES[noteKey] || null;
    var msg = el('p', { class: 'lcdMsg', role: 'alert' });
    var note = n ? el('p', { class: n[1] ? 'lcdMsg' : 'lcdNote', role: 'status', text: n[0] }) : null;
    var user = el('input', { name: 'username', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', required: true, maxlength: 32, placeholder: 'Username' });
    var pass = el('input', { name: 'password', type: 'password', autocomplete: mode === 'signup' ? 'new-password' : 'current-password', required: true, maxlength: 200, placeholder: 'Password' });
    var display = el('input', { name: 'displayName', autocomplete: 'name', maxlength: 60, placeholder: 'Your name (shown on changes)' });
    var remember = el('input', { type: 'checkbox', name: 'remember', value: '1', checked: true });
    var submit = el('button', { type: 'submit', class: 'lcdBtn lcdPrimary', text: mode === 'signup' ? 'Request access' : 'Sign in' });
    var form = el('form', { class: 'lcdForm', method: mode === 'login' ? 'post' : null, action: mode === 'login' ? '/api/auth/login' : null, onsubmit: function (e) {
      if (mode === 'login') {
        // Use a normal same-origin form navigation for password sign-in. This avoids
        // WebKit/in-app-browser fetch failures on cellular and lets the browser apply
        // Set-Cookie before following the server's 303 back to the simulator.
        submit.disabled = true; msg.textContent = 'Connecting securely…';
        setTimeout(function () {
          if (gate && document.body.contains(gate) && submit.disabled) msg.textContent = 'Sign-in is taking longer than expected. Wait for the page to respond, or reopen the site to check whether a session was saved.';
        }, 20000);
        return;
      }
      e.preventDefault(); submit.disabled = true; msg.textContent = '';
      api('/api/auth/signup', { username: user.value, password: pass.value, displayName: display.value }).then(function (d) { show('login', null); var m2 = gate.querySelector('.lcdMsg'); if (m2) { m2.className = 'lcdNote'; m2.textContent = d.message; } }, function (e) { msg.textContent = e.message; submit.disabled = false; });
    } },
      mode === 'login' ? el('input', { type: 'hidden', name: 'csrf', value: 'anon' }) : null,
      el('label', null, 'Username', user),
      mode === 'signup' ? el('label', null, 'Name', display) : null,
      el('label', null, mode === 'signup' ? 'Password (at least 10 characters)' : 'Password', pass),
      mode === 'login' ? el('label', { class: 'lcdCheck' }, remember, ' Keep me signed in on this device') : null,
      submit, msg,
      el('button', { type: 'button', class: 'lcdLink', text: mode === 'signup' ? 'I already have an account \u2014 sign in' : providers.google ? 'No Google account? Request access with a username' : 'Need an account? Request access with a username', onclick: function () { show(mode === 'signup' ? 'login' : 'signup'); var d = gate.querySelector('details'); if (d) d.open = true; } }));
    var g = null;
    if (providers.google) { g = el('a', { class: 'lcdGoogle', href: '/api/auth/google/start' }); g.innerHTML = G_LOGO; g.appendChild(el('span', { text: 'Continue with Google' })); }
    var body;
    if (mode === 'setup') body = [el('p', { class: 'lcdP', text: 'This server has no owner account yet. On the server computer, run:' }), el('code', { text: 'node server/setup-owner.js' }), el('button', { class: 'lcdLink', text: 'I did it \u2014 reload', onclick: function () { location.reload(); } })];
    else if (g) body = [g, el('p', { class: 'lcdSmall', text: 'New here? Continue with Google to request access. The store owner approves every account; Google sign-in alone doesn\u2019t grant access.' }),
      el('details', { open: mode === 'signup' || !!(noteKey && /^(ended|signedout)$/.test(noteKey) && false) }, el('summary', { text: 'Sign in with a username instead' }), form)];
    else body = [form, mode === 'signup' ? el('p', { class: 'lcdSmall', text: 'The store owner approves every new account. You can sign in once approved.' }) : null];
    var cardEl = el('div', { class: 'lcdCard lcdGlass' },
      el('div', { class: 'lcdBrand' }, el('img', { class: 'lcdBrandLockup', src: '/assets/brand/lockup_original_crop.png', alt: 'Loose Change Depot' }), el('span', { text: 'Optional sign-in \u00b7 shared image editing and admin' })), note);
    body.forEach(function (b) { if (b) cardEl.appendChild(b); });
    cardEl.appendChild(el('a', { class: 'lcdLink', href: '/', text: 'Continue to the simulator without signing in' }));
    gate = el('div', { id: 'lcdGate', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Sign in' }, cardEl);
    document.body.appendChild(gate);
    if (mode !== 'setup' && !g) setTimeout(function () { user.focus(); }, 50);
  }
  function boot() {
    wipe();
    var key = new URLSearchParams(location.search).get('m');
    var tries = 0;
    (function check() {
      api('/api/me').then(function (d) {
        if (d.signedIn && d.user && d.user.status === 'approved') { location.replace('/'); return; }
        providers = d.providers || providers;
        show(d.ownerExists ? 'login' : 'setup', key || (d.sessionEnded ? 'ended' : d.signedIn && d.user && d.user.status !== 'approved' ? 'access' : null));
      }, function (e) {
        // one quiet retry for flaky mobile links, then a clear message + Retry
        if ((e.kind === 'network' || e.kind === 'timeout') && tries++ < 1) { setTimeout(check, 1500); return; }
        show('login', null); var m = gate.querySelector('.lcdMsg');
        if (m) { m.textContent = e.message; m.appendChild(el('br')); m.appendChild(el('small', { text: errDetail(e) })); m.appendChild(el('br')); m.appendChild(el('button', { type: 'button', class: 'lcdBtn lcdSm', text: 'Retry', onclick: function () { tries = 0; check(); } })); }
      });
    })();
    if ('serviceWorker' in navigator && window.isSecureContext) {
      var hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!hadController) { hadController = true; return; }
        // Do not reload a sign-in form while someone is entering credentials; the
        // normal form submit navigates to the latest simulator shell afterward.
        // Let the current navigation finish; a controller change during boot
        // must never restart the simulator loading screen.
      });
      navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).then(function (registration) {
        function check() { if (document.visibilityState === 'visible') registration.update().catch(function () {}); }
        window.addEventListener('focus', check);
        document.addEventListener('visibilitychange', check);
        window.setInterval(check, 60000);
        check();
      }).catch(function () {});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
