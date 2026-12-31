/* Vortclip credits: balance pill + auth headers for job creation.
   The backend ledger is the authority; this only displays and forwards. */
(function () {
  var API = 'https://clipforge-backend-pqnx.onrender.com';
  var state = { balance: null, creditsPerClip: 10, enforcement: null };

  function pill() {
    var el = document.getElementById('vortclip-credits');
    if (el) return el;
    var host = document.getElementById('vortclip-controls');
    if (!host) return null;
    el = document.createElement('a');
    el.id = 'vortclip-credits';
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
    if (!window.VortclipAuth) return Promise.resolve({});
    return window.VortclipAuth.getAccessToken().then(function (token) {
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
      if (window.VortclipAuth) window.VortclipAuth.openSignIn();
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

  window.VortclipCredits = {
    authHeaders: authHeaders,
    refresh: refresh,
    describeError: describeError,
    noteCharge: noteCharge,
    state: state
  };

  document.addEventListener('vortclip:auth', refresh);
  document.addEventListener('DOMContentLoaded', function () { setTimeout(refresh, 600); });
  if (document.readyState !== 'loading') setTimeout(refresh, 600);
})();

/* Owner Pro + redesign loader. Owner status comes only from the backend balance response (Supabase-verified email server-side); this code never grants credits. */
(function(){
  var s=document.createElement('script');s.src='/redesign.js?v=20261230';s.defer=true;document.head.appendChild(s);
  var API='https://clipforge-backend-pqnx.onrender.com';
  function applyOwner(){
    var pill=document.getElementById('vortclip-credits');
    if(pill){pill.textContent='∞ Owner Pro';pill.title='Owner Pro — unlimited credits, no deduction';pill.style.background='linear-gradient(92deg,#c6ff4a,#38e8ff)';pill.style.color='#071018';pill.style.fontWeight='950';}
    document.querySelectorAll('ins.adsbygoogle,.adsbygoogle,[id*="promo" i],[class*="promo" i]').forEach(function(el){el.style.display='none'});
    try{localStorage.setItem('vortclip_owner_pro','1')}catch(e){}
    document.body&&document.body.classList.add('vortclip-owner');
  }
  function check(){
    if(!window.VortclipCredits)return;
    window.VortclipCredits.authHeaders().then(function(h){
      if(!h.Authorization){try{localStorage.removeItem('vortclip_owner_pro')}catch(e){}return;}
      return fetch(API+'/api/credits/balance',{headers:h}).then(function(r){return r.ok?r.json():null}).then(function(j){
        if(j&&(j.owner||j.unlimited)){window.VortclipCredits.state.owner=true;window.VortclipCredits.state.unlimited=true;window.VortclipCredits.state.plan='owner_pro';applyOwner();}
        else{try{localStorage.removeItem('vortclip_owner_pro')}catch(e){}}
      });
    }).catch(function(){});
  }
  document.addEventListener('vortclip:auth',function(){setTimeout(check,800)});
  setTimeout(check,1400);setInterval(check,15000);
})();

/* Owner check via /me (normal CORS route) + force pill visible. */
(function(){function c(){if(!window.VortclipCredits)return;window.VortclipCredits.authHeaders().then(function(h){if(!h.Authorization)return;return fetch('https://clipforge-backend-pqnx.onrender.com/api/credits/me',{headers:h}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.owner){var p=document.getElementById('vortclip-credits');if(p){p.style.display='inline-flex';p.textContent='∞ Owner Pro';p.style.background='linear-gradient(92deg,#c6ff4a,#38e8ff)';p.style.color='#071018';p.style.fontWeight='950'}document.querySelectorAll('ins.adsbygoogle,[class*="promo" i]').forEach(function(el){el.style.display='none'});try{localStorage.setItem('vortclip_owner_pro','1')}catch(e){}}})}).catch(function(){})}setTimeout(c,1800);setInterval(c,12000);document.addEventListener('vortclip:auth',function(){setTimeout(c,900)});})();

(function(){var s=document.createElement('script');s.src='/redesign.js?v=20261231';document.head.appendChild(s);})();
