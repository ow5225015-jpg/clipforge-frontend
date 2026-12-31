// Vortclip upgrade promotion for free / demo users.
// Shows once, then snoozes for 7 days after dismissal. Paid users
// (per the backend entitlement check) never see it.
(function () {
  var KEY = 'vortclip-promo-dismissed';
  var SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
  try {
    var last = Number(localStorage.getItem(KEY) || 0);
    if (last && Date.now() - last < SNOOZE_MS) return;
  } catch (e) {}

  function signedInEmail() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('sb-') === 0 && k.indexOf('-auth-token') > 0) {
          var v = JSON.parse(localStorage.getItem(k) || '{}');
          var u = v.user || (v.currentSession && v.currentSession.user);
          if (u && u.email) return u.email;
        }
      }
    } catch (e) {}
    return '';
  }

  function isPaid() {
    var email = signedInEmail();
    if (!email) return Promise.resolve(false); // demo / guest = free
    return fetch('https://clipforge-backend-pqnx.onrender.com/api/entitlement?email=' + encodeURIComponent(email))
      .then(function (r) { return r.ok ? r.json() : { plan: 'free' }; })
      .then(function (j) { return j && j.plan && j.plan !== 'free'; })
      .catch(function () { return false; });
  }

  function dismiss(el) {
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
    el.remove();
  }

  function show() {
    if (document.getElementById('vortclip-promo')) return;
    var auth = document.getElementById('vortclip-auth');
    if (auth && auth.classList.contains('open')) { setTimeout(show, 5000); return; }
    var wrap = document.createElement('div');
    wrap.id = 'vortclip-promo';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'vortclip-promo-title');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(5,5,12,.72);display:flex;align-items:center;justify-content:center;padding:18px';
    wrap.innerHTML =
      '<div style="max-width:460px;width:100%;background:#151522;color:#f4f4f8;border:1px solid #a855f7;border-radius:22px;padding:28px;box-shadow:0 24px 70px rgba(0,0,0,.55);font-family:Inter,system-ui,Arial,sans-serif;position:relative">' +
      '<button type="button" data-close aria-label="Close" style="position:absolute;top:12px;right:14px;background:none;border:0;color:#b9b9cc;font-size:24px;cursor:pointer">\u00d7</button>' +
      '<p style="margin:0 0 6px;color:#c084fc;font-weight:800;letter-spacing:.08em;font-size:12px">FREE PLAN \u00b7 100 CREDITS/MONTH</p>' +
      '<h2 id="vortclip-promo-title" style="margin:0 0 10px;font-size:30px;line-height:1.15">Make 10\u00d7 more clips with Creator</h2>' +
      '<p style="color:#cfcfe0;line-height:1.6;margin:0 0 16px">You are on the free demo plan (10 clips, 720p, Vortclip watermark). Upgrade for <b>1,000 credits/month (100 clips)</b>, 1080p, priority queue, custom watermark and longer source videos.</p>' +
      '<p style="margin:0 0 20px"><span style="font-size:38px;font-weight:900">$9</span> <span style="color:#a7a7bd">/month \u00b7 Creator</span><br><span style="color:#b9b9cc;font-size:14px">or Pro: $19/month \u00b7 3,000 credits (300 clips), fastest queue.</span></p>' +
      '<a href="/pricing.html#checkout" style="display:block;text-align:center;background:linear-gradient(90deg,#7c3aed,#ec4899);color:#fff;text-decoration:none;border-radius:999px;padding:14px 20px;font-weight:900">Upgrade with crypto</a>' +
      '<button type="button" data-close style="display:block;width:100%;margin-top:10px;background:none;border:0;color:#b9b9cc;padding:10px;cursor:pointer;font-weight:700">Keep using free</button>' +
      '<p style="color:#8b8ba3;font-size:12px;text-align:center;margin:6px 0 0">No card needed. TRC20/BEP20/BTC verified on-chain; Binance Pay manual.</p></div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap || e.target.hasAttribute('data-close')) dismiss(wrap);
    });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape' && document.body.contains(wrap)) { dismiss(wrap); document.removeEventListener('keydown', esc); }
    });
    var closeBtn = wrap.querySelector('[data-close]');
    if (closeBtn) closeBtn.focus();
  }

  // Demo trigger: shortly after landing, or sooner once the visitor
  // starts using the studio (first click in the create section).
  var shown = false;
  function maybeShow() {
    if (shown) return;
    shown = true;
    isPaid().then(function (paid) { if (!paid) show(); });
  }
  setTimeout(maybeShow, 20000);
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('#create, a[href="#create"], a[href="/#create"]');
    if (t) setTimeout(maybeShow, 8000);
  }, true);
})();
