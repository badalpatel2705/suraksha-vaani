import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEMO_ACCESS_ACCOUNT,
  DEMO_LOGIN_HINT,
  loginDemoWorker,
  registerDemoWorker,
} from './demoAuth.ts';

test('demo login succeeds with default demo credentials', () => {
  const res = loginDemoWorker(DEMO_LOGIN_HINT.email, DEMO_LOGIN_HINT.passcode, []);
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.account.id, DEMO_ACCESS_ACCOUNT.id);
    assert.equal(res.account.name, 'Demo Worker');
  }
});

test('demo registration creates a new worker and allows sign-in', () => {
  const reg = registerDemoWorker(
    'Kiran Solanki',
    'kiran@factory.demo',
    '1234',
    'Shift B',
    []
  );
  assert.equal(reg.ok, true);
  if (reg.ok) {
    assert.equal(reg.account.name, 'Kiran Solanki');
    const login = loginDemoWorker('kiran@factory.demo', '1234', reg.users);
    assert.equal(login.ok, true);
    if (login.ok) {
      assert.equal(login.account.email, 'kiran@factory.demo');
    }
  }
});

test('demo login rejects invalid credentials and duplicate registration', () => {
  const badLogin = loginDemoWorker('unknown@factory.demo', 'wrong', []);
  assert.equal(badLogin.ok, false);

  const dupReg = registerDemoWorker(
    'Duplicate',
    DEMO_LOGIN_HINT.email,
    '9999',
    'Shift A',
    []
  );
  assert.equal(dupReg.ok, false);
});
