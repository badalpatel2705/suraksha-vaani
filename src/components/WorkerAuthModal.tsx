import { AlertOctagon, LogIn, ShieldCheck, UserPlus, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  DEMO_ACCESS_ACCOUNT,
  DEMO_LOGIN_HINT,
  loginDemoWorker,
  registerDemoWorker,
  type DemoWorkerAccount,
} from '../data/demoAuth';

interface WorkerAuthModalProps {
  isOpen: boolean;
  isGateMode: boolean;
  onAuthenticated: (account: DemoWorkerAccount) => void;
  onOpenEmergency: () => void;
  onClose?: () => void;
}

export function WorkerAuthModal({
  isOpen,
  isGateMode,
  onAuthenticated,
  onOpenEmergency,
  onClose,
}: WorkerAuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(DEMO_LOGIN_HINT.email);
  const [passcode, setPasscode] = useState(DEMO_LOGIN_HINT.passcode);
  const [shift, setShift] = useState('Shift A • Shop Floor');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'login') {
      const res = loginDemoWorker(email, passcode);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      onAuthenticated(res.account);
      return;
    }

    const res = registerDemoWorker(name, email, passcode, shift);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    onAuthenticated(res.account);
  };

  const handleDemoAccess = () => {
    setError(null);
    onAuthenticated(DEMO_ACCESS_ACCOUNT);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="worker-auth-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#081426] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="worker-auth-title" className="text-base font-bold">
                Suraksha Vaani — Worker Access
              </h2>
              <p className="text-[11px] text-blue-200">
                DEMO ONLY • Local Browser Session (No Backend Secrets)
              </p>
            </div>
          </div>

          {!isGateMode && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close worker access dialog"
              className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="space-y-4 p-5">
          {/* Emergency Access Always Available Without Login */}
          <button
            type="button"
            onClick={onOpenEmergency}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700 transition-colors hover:bg-red-600 hover:text-white"
          >
            <AlertOctagon className="h-4 w-4" aria-hidden="true" />
            <span>Emergency Help (Accessible Without Login)</span>
          </button>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`cursor-pointer rounded-lg py-1.5 text-xs font-bold transition-colors ${
                mode === 'login' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setEmail('');
                setPasscode('');
                setError(null);
              }}
              className={`cursor-pointer rounded-lg py-1.5 text-xs font-bold transition-colors ${
                mode === 'register' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'register' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Worker Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Patel"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Worker ID / Email
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="worker@surakshavaani.demo"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Demo Passcode
              </label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Shift / Line
                </label>
                <input
                  type="text"
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  placeholder="Shift A • Shop Floor"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
            >
              {mode === 'login' ? (
                <>
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Sign In (Demo)</span>
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Register Demo Worker</span>
                </>
              )}
            </button>
          </form>

          {/* 1-Click Demo Access */}
          <div className="border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={handleDemoAccess}
              className="w-full cursor-pointer rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-800 transition-colors hover:bg-blue-100"
            >
              1-Click Demo Access (worker@surakshavaani.demo)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
