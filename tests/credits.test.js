const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');

function load(fetchImpl) {
  const listeners = {};
  const pillHost = { firstChild: null, insertBefore(el) { this.el = el; } };
  const document = {
    readyState: 'complete',
    addEventListener: (name, fn) => { listeners[name] = fn; },
    getElementById: (id) => id === 'vortclip-controls' ? pillHost : (pillHost.el && pillHost.el.id === id ? pillHost.el : null),
    createElement: () => ({ style: {} }),
  };
  const window = {
    VortclipAuth: {
      getAccessToken: async () => 'tok-123',
      openSignIn: () => { window.openedSignIn = true; },
    },
  };
  const sandbox = { window, document, fetch: fetchImpl, setTimeout: () => 0, Promise, console };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync('credits.js', 'utf8'), sandbox);
  return { window, pillHost };
}

test('authHeaders forwards the Supabase token', async () => {
  const { window } = load(async () => ({ ok: true, json: async () => ({}) }));
  const headers = await window.VortclipCredits.authHeaders();
  assert.strictEqual(headers.Authorization, 'Bearer tok-123');
});

test('refresh reads balance from backend', async () => {
  const { window, pillHost } = load(async (url, opts) => {
    assert.ok(url.endsWith('/api/credits/balance'));
    assert.strictEqual(opts.headers.Authorization, 'Bearer tok-123');
    return { ok: true, json: async () => ({ enforcement: true, balance: 70, credits_per_clip: 10 }) };
  });
  const state = await window.VortclipCredits.refresh();
  assert.strictEqual(state.balance, 70);
  assert.ok(pillHost.el.textContent.includes('70 credits'));
});

test('402 insufficient credits message includes balance and required', () => {
  const { window } = load(async () => ({ ok: true, json: async () => ({}) }));
  const msg = window.VortclipCredits.describeError(
    { detail: { code: 'insufficient_credits', balance: 20, required: 30 } }, 402);
  assert.ok(msg.includes('30') && msg.includes('20'));
  assert.strictEqual(window.VortclipCredits.state.balance, 20);
});

test('401 opens sign-in and explains free credits', () => {
  const { window } = load(async () => ({ ok: true, json: async () => ({}) }));
  const msg = window.VortclipCredits.describeError(
    { detail: { code: 'sign_in_required' } }, 401);
  assert.ok(msg.includes('100 free credits'));
  assert.strictEqual(window.openedSignIn, true);
});

test('noteCharge updates pill from job response', () => {
  const { window } = load(async () => ({ ok: true, json: async () => ({}) }));
  window.VortclipCredits.noteCharge({ credits_charged: 30, balance: 40 });
  assert.strictEqual(window.VortclipCredits.state.balance, 40);
});

test('index sends auth headers on both job endpoints', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.ok(html.includes("fetch(API+'/jobs/upload',{method:'POST',headers:authH"));
  assert.ok(html.includes("Object.assign({'Content-Type':'application/json'},authH)"));
  assert.ok(html.includes('/credits.js'));
});
