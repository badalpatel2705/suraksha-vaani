export interface DemoWorkerAccount {
  id: string;
  name: string;
  email: string;
  shift: string;
  isDemoPreset?: boolean;
}

interface StoredDemoUser extends DemoWorkerAccount {
  passcode: string;
}

export const DEMO_ACCESS_ACCOUNT: DemoWorkerAccount = {
  id: 'demo-worker-01',
  name: 'Demo Worker',
  email: 'worker@surakshavaani.demo',
  shift: 'Shift A • Shop Floor',
  isDemoPreset: true,
};

export const DEMO_LOGIN_HINT = {
  email: 'worker@surakshavaani.demo',
  passcode: 'demo123',
};

const USERS_STORAGE_KEY = 'suraksha_vaani_demo_users_v1';
const SESSION_STORAGE_KEY = 'suraksha_vaani_demo_session_v1';

function readStoredUsers(): StoredDemoUser[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredUsers(users: StoredDemoUser[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

export function getSavedWorkerSession(): DemoWorkerAccount | null {
  if (typeof window === 'undefined') return DEMO_ACCESS_ACCOUNT;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (raw === 'signed-out') return null;
    if (!raw) return DEMO_ACCESS_ACCOUNT;
    return JSON.parse(raw) as DemoWorkerAccount;
  } catch {
    return DEMO_ACCESS_ACCOUNT;
  }
}

export function saveWorkerSession(account: DemoWorkerAccount | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (account === null) {
      window.localStorage.setItem(SESSION_STORAGE_KEY, 'signed-out');
    } else {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(account));
    }
  } catch {
    // Ignore storage errors
  }
}

export function loginDemoWorker(
  emailInput: string,
  passcodeInput: string,
  customUsers?: StoredDemoUser[]
): { ok: true; account: DemoWorkerAccount } | { ok: false; error: string } {
  const email = emailInput.trim().toLowerCase();
  const passcode = passcodeInput.trim();

  if (!email || !passcode) {
    return { ok: false, error: 'Please enter both email/ID and demo passcode.' };
  }

  if (
    email === DEMO_LOGIN_HINT.email &&
    passcode === DEMO_LOGIN_HINT.passcode
  ) {
    return { ok: true, account: DEMO_ACCESS_ACCOUNT };
  }

  const users = customUsers ?? readStoredUsers();
  const matched = users.find(
    (u) => u.email.toLowerCase() === email && u.passcode === passcode
  );

  if (!matched) {
    return {
      ok: false,
      error:
        'Invalid demo credentials. Use worker@surakshavaani.demo / demo123 or register a demo account.',
    };
  }

  return {
    ok: true,
    account: {
      id: matched.id,
      name: matched.name,
      email: matched.email,
      shift: matched.shift,
    },
  };
}

export function registerDemoWorker(
  nameInput: string,
  emailInput: string,
  passcodeInput: string,
  shiftInput: string,
  existingUsers?: StoredDemoUser[]
):
  | { ok: true; account: DemoWorkerAccount; users: StoredDemoUser[] }
  | { ok: false; error: string } {
  const name = nameInput.trim();
  const email = emailInput.trim().toLowerCase();
  const passcode = passcodeInput.trim();
  const shift = shiftInput.trim() || 'Shift A • Shop Floor';

  if (!name || !email || !passcode) {
    return { ok: false, error: 'Name, email/worker ID, and demo passcode are required.' };
  }

  if (passcode.length < 4) {
    return { ok: false, error: 'Demo passcode must be at least 4 characters.' };
  }

  const users = existingUsers ?? readStoredUsers();
  if (
    email === DEMO_LOGIN_HINT.email ||
    users.some((u) => u.email.toLowerCase() === email)
  ) {
    return { ok: false, error: 'An account with this email/worker ID already exists.' };
  }

  const newStored: StoredDemoUser = {
    id: `worker-${Date.now().toString(36)}`,
    name,
    email,
    shift,
    passcode,
  };

  const updated = [...users, newStored];
  if (!existingUsers) {
    writeStoredUsers(updated);
  }

  return {
    ok: true,
    account: {
      id: newStored.id,
      name: newStored.name,
      email: newStored.email,
      shift: newStored.shift,
    },
    users: updated,
  };
}
