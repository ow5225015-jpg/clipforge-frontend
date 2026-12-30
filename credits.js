/* Clipora credits: balance pill + auth headers for job creation.
   The backend ledger is the authority; this only displays and forwards. */
(function () {
  var API = 'https://clipforge-backend-pqnx.onrender.com';
  var state = { balance: null, creditsPerClip: 10, enforcement: null };

  function pill() {
    var el = document.getElementById('clipora-credits');
    if (el) return el;
    var host = document.getElementById('clipora-controls');
    if (!host) return null;
    el = document.createElement('a');
    el.id = 'clipora-credits';
    el.href = 'pricing.html';
    el.title = 'Credits balance - click to top up';
    el.style.cssText = 'display:none;align-items:center;gap:6px;padding:7px 13px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px;font-weight:700;color:inherit;text-decoration:none;white-space:nowrap';
    host.insertBefore(el, host.firstChild);
    return el;
  }

  function render() {
    var el = pill();
    if (!el) return;
    if (state.balance === null) { el.style.display = 'none'; return; }
    el.style.display = 'inline-flex';
    el.textContent = '\u26a1 ' + state.balance + ' credits';
    el.style.color = state.balance < state.creditsPerClip ? '#ff8fa3' : '';
  }

  function authHeaders() {
    if (!window.CliporaAuth) return Promise.resolve({});
    return window.CliporaAuth.getAccessToken().then(function (token) {
      return token ? { Authorization: 'Bearer ' + token } : {};
    }).catch(function () { return {}; });
  }

  function refresh() {
    return authHeaders().then(function (headers) {
      if (!headers.Authorization) { state.balance = null; render(); return state; }
      return fetch(API + '/api/credits/balance', { headers: headers })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (j && j.enforcement) {
            state.balance = j.balance;
            state.creditsPerClip = j.credits_per_clip || 10;
            state.enforcement = true;
          } else {
            state.balance = null;
            state.enforcement = j ? false : null;
          }
          render();
          return state;
        }).catch(function () { return state; });
    });
  }

  /* Turn a backend error body into a user message + side effect. */
  function describeError(body, status) {
    var d = body && body.detail;
    if (d && d.code === 'insufficient_credits') {
      state.balance = d.balance; render();
      return 'Not enough credits: this needs ' + d.required + ' but you have ' +
        d.balance + '. Top up on the pricing page to continue.';
    }
    if (status === 401 || (d && (d.code === 'sign_in_required' || d.code === 'invalid_session'))) {
      if (window.CliporaAuth) window.CliporaAuth.openSignIn();
      return 'Sign in to create clips - new accounts get 100 free credits.';
    }
    if (d && d.message) return d.message;
    return null;
  }

  function noteCharge(credits) {
    if (credits && typeof credits.balance === 'number') {
      state.balance = credits.balance; render();
    } else {
      refresh();
    }
  }

  window.CliporaCredits = {
    authHeaders: authHeaders,
    refresh: refresh,
    describeError: describeError,
    noteCharge: noteCharge,
    state: state
  };

  document.addEventListener('clipora:auth', refresh);
  document.addEventListener('DOMContentLoaded', function () { setTimeout(refresh, 600); });
  if (document.readyState !== 'loading') setTimeout(refresh, 600);
})();
