import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Cloud, LogOut, Mail, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { broadcastSuiteSso, type FirebaseUser } from '../lib/firebase';

type AuthMode = 'signin' | 'signup' | 'reset';

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  user: FirebaseUser | null;
  cloudLoading: boolean;
  onSignInGoogle: () => Promise<FirebaseUser>;
  onSignInEmail: (email: string, password: string) => Promise<FirebaseUser>;
  onCreateAccount: (email: string, password: string) => Promise<FirebaseUser>;
  onResetPassword: (email: string) => Promise<void>;
  onSignOut: () => Promise<void>;
  onRefreshCloud: () => Promise<void>;
}

export function AuthModal({
  open,
  onClose,
  user,
  cloudLoading,
  onSignInGoogle,
  onSignInEmail,
  onCreateAccount,
  onResetPassword,
  onSignOut,
  onRefreshCloud,
}: AuthModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const pointerDownOnBackdropRef = useRef(false);
  const formRevisionRef = useRef(0);
  const titleId = useId();
  const emailId = useId();
  const passwordId = useId();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const clearForm = useCallback(() => {
    formRevisionRef.current += 1;
    setPassword('');
    setError(null);
    setNotice(null);
  }, []);

  const dismiss = useCallback(() => {
    clearForm();
    onClose();
  }, [clearForm, onClose]);

  const dismissRef = useRef(dismiss);
  dismissRef.current = dismiss;
  const busyRef = useRef(busy);
  busyRef.current = busy;

  // Use a body-portaled role="dialog" overlay instead of <dialog>.showModal() so browser
  // password-manager popups (e.g. iCloud Passwords) injected onto <body>/<html> are never
  // marked inert by the HTML top-layer modal trap.
  useEffect(() => {
    if (!open) {
      clearForm();
      return;
    }

    const focused = document.activeElement;
    previousFocusRef.current = focused instanceof HTMLElement ? focused : null;
    pointerDownOnBackdropRef.current = false;

    const appRoot = document.getElementById('root') as (HTMLElement & { inert?: boolean }) | null;
    const prevRootInert = appRoot?.inert ?? false;
    const prevRootAriaHidden = appRoot?.getAttribute('aria-hidden') ?? null;
    if (appRoot) {
      appRoot.inert = true;
      appRoot.setAttribute('aria-hidden', 'true');
    }

    const bodyWasLocked = document.body.classList.contains('overflow-hidden');
    document.body.classList.add('overflow-hidden');

    const dialog = dialogRef.current;
    if (dialog) {
      const firstFocusable = dialog.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      (firstFocusable ?? dialog).focus({ preventScroll: true });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (!busyRef.current) {
          event.preventDefault();
          dismissRef.current();
        }
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;
      const focusables = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.getClientRects().length > 0 && window.getComputedStyle(el).visibility !== 'hidden',
      );
      if (focusables.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active) || active === dialog) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (appRoot) {
        appRoot.inert = prevRootInert;
        if (prevRootAriaHidden === null) appRoot.removeAttribute('aria-hidden');
        else appRoot.setAttribute('aria-hidden', prevRootAriaHidden);
      }
      if (!bodyWasLocked) document.body.classList.remove('overflow-hidden');
      const prior = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prior && prior.isConnected) {
        requestAnimationFrame(() => prior.focus());
      }
    };
  }, [open, clearForm]);

  // An account change can also come from another guide tab.
  useEffect(() => {
    setEmail('');
    setPassword('');
    setError(null);
    setNotice(null);
  }, [user?.uid]);

  const handleBackdropPointerDown: React.PointerEventHandler<HTMLDivElement> = (event) => {
    pointerDownOnBackdropRef.current = event.target === event.currentTarget;
  };

  const handleBackdropClick: React.MouseEventHandler<HTMLDivElement> = (event) => {
    const shouldClose =
      !busy && pointerDownOnBackdropRef.current && event.target === event.currentTarget;
    pointerDownOnBackdropRef.current = false;
    if (shouldClose) dismiss();
  };

  const handleGoogleClick = async () => {
    clearForm();
    const revision = formRevisionRef.current;
    setBusy(true);
    try {
      const signedInUser = await onSignInGoogle();
      broadcastSuiteSso(signedInUser.uid);
      if (formRevisionRef.current === revision) dismiss();
    } catch (err) {
      if (formRevisionRef.current === revision) {
        setError(err instanceof Error ? err.message : 'Unable to sign in with Google.');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit: React.FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    if (busy) return;
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Enter your email address.');
      return;
    }
    if (mode !== 'reset' && password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const revision = formRevisionRef.current;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === 'reset') {
        await onResetPassword(trimmedEmail);
        if (formRevisionRef.current === revision) {
          setNotice('Password reset link sent. Check your inbox and spam folder.');
        }
        return;
      }
      const signedInUser = await (mode === 'signin'
        ? onSignInEmail(trimmedEmail, password)
        : onCreateAccount(trimmedEmail, password));
      broadcastSuiteSso(signedInUser.uid);
      if (formRevisionRef.current === revision) dismiss();
    } catch (err) {
      if (formRevisionRef.current === revision) {
        setError(err instanceof Error ? err.message : 'Could not complete your request.');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSignOutClick = async () => {
    setEmail('');
    clearForm();
    const revision = formRevisionRef.current;
    setBusy(true);
    try {
      await onSignOut();
      broadcastSuiteSso(null);
      if (formRevisionRef.current === revision) dismiss();
    } catch (err) {
      if (formRevisionRef.current === revision) {
        setError(err instanceof Error ? err.message : 'Unable to sign out right now.');
      }
    } finally {
      setBusy(false);
    }
  };

  if (!open) return null;

  return createPortal(
    <div
      className="archive-dialog-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      onPointerDown={handleBackdropPointerDown}
      onPointerCancel={() => {
        pointerDownOnBackdropRef.current = false;
      }}
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="archive-dialog max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#c7b58d] bg-[#fffdf7] p-0 text-[#171e2b] shadow-2xl dark:border-[#d4af5f]/35 dark:bg-[#0e1422] dark:text-[#f1ede4]"
      >
        <div className="p-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#dfd2b5] pb-4 dark:border-slate-700/70">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8c661c] dark:text-[#d4af5f]">
              Shared Guide Account
            </p>
            <h2
              id={titleId}
              className="mt-1 font-display text-xl font-bold tracking-wide text-[#171e2b] dark:text-[#f5efe2]"
            >
              {user ? 'Archive Cloud Account' : 'Sign In to Cloud Progress'}
            </h2>
          </div>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close account dialog"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-[#d7c8a6] bg-[#f6f2e8] text-[#434e61] transition-colors hover:border-[#8c661c] hover:text-[#171e2b] dark:border-slate-700 dark:bg-[#0a0f1c] dark:text-slate-300 dark:hover:border-[#d4af5f]/60 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#d7c8a6] bg-[#f6f2e8] px-3.5 py-3 text-xs leading-relaxed text-[#3c4658] dark:border-[#d4af5f]/25 dark:bg-[#0a0f1c] dark:text-slate-300">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#8c661c] dark:text-[#d4af5f]"
            aria-hidden="true"
          />
          <p>
            Sign in once to use the same account across the guides in this archive. You can view
            your cloud saves here without changing them.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-400/60 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
          >
            {error}
          </div>
        )}

        {notice && (
          <div
            role="status"
            className="mt-4 rounded-xl border border-emerald-500/50 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-950/40 dark:text-emerald-200"
          >
            {notice}
          </div>
        )}

        {user ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#dfd2b5] bg-[#faf6ec] p-4 dark:border-slate-700/80 dark:bg-[#0a0f1c]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <Cloud className="h-4 w-4" aria-hidden="true" />
                <span>Signed in across guides</span>
              </div>
              <p className="mt-2 truncate text-sm font-semibold text-[#171e2b] dark:text-white">
                {user.email || user.displayName || 'Shared Guide Account'}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                disabled={busy || cloudLoading}
                onClick={() => void onRefreshCloud()}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#c7b58d] bg-[#f6f2e8] px-4 py-2 text-sm font-semibold text-[#171e2b] transition-colors hover:border-[#8c661c] hover:bg-[#efe8d8] disabled:opacity-60 dark:border-[#d4af5f]/40 dark:bg-[#141d31] dark:text-[#f1ede4] dark:hover:border-[#d4af5f]"
              >
                <RefreshCw
                  className={cloudLoading ? 'h-4 w-4 animate-spin' : 'h-4 w-4'}
                  aria-hidden="true"
                />
                <span>{cloudLoading ? 'Reading Cloud…' : 'Refresh Cloud'}</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleSignOutClick()}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-900 transition-colors hover:bg-red-100 disabled:opacity-60 dark:border-red-500/40 dark:bg-red-950/35 dark:text-red-200 dark:hover:bg-red-950/60"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleGoogleClick()}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-[#c7b58d] bg-[#faf6ec] px-4 py-2.5 text-sm font-semibold text-[#171e2b] transition-colors hover:border-[#8c661c] hover:bg-[#f2ead8] disabled:opacity-60 dark:border-[#d4af5f]/45 dark:bg-[#141d31] dark:text-[#f5efe2] dark:hover:border-[#d4af5f] dark:hover:bg-[#19243d]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.27-2.09 3.57-5.17 3.57-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.87-3.01c-1.07.72-2.45 1.14-4.07 1.14-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.26A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.55.37-2.26V6.64H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.36l4-3.1z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.27 6.64l4 3.1C6.22 6.89 8.87 4.77 12 4.77z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-widest text-[#6b7280] dark:text-slate-400">
              <span className="h-px flex-1 bg-[#dfd2b5] dark:bg-slate-700/80" />
              <span>or email</span>
              <span className="h-px flex-1 bg-[#dfd2b5] dark:bg-slate-700/80" />
            </div>

            <div
              role="group"
              aria-label="Email authentication mode"
              className="grid grid-cols-3 gap-1 rounded-xl border border-[#dfd2b5] bg-[#f4eee0] p-1 dark:border-slate-700/80 dark:bg-[#0a0f1c]"
            >
              {(
                [
                  ['signin', 'Sign In'],
                  ['signup', 'Create'],
                  ['reset', 'Reset'],
                ] as const
              ).map(([nextMode, label]) => (
                <button
                  key={nextMode}
                  type="button"
                  aria-pressed={mode === nextMode}
                  onClick={() => {
                    if (nextMode === mode) return;
                    setMode(nextMode);
                    clearForm();
                  }}
                  className={
                    mode === nextMode
                      ? 'min-h-9 rounded-lg bg-[#fffdf7] px-2 text-xs font-semibold text-[#171e2b] shadow-sm dark:bg-[#19243d] dark:text-[#f5efe2]'
                      : 'min-h-9 rounded-lg px-2 text-xs font-medium text-[#5a6477] transition-colors hover:text-[#171e2b] dark:text-slate-400 dark:hover:text-slate-200'
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <form onSubmit={(e) => void handleEmailSubmit(e)} className="space-y-3">
              <div>
                <label
                  htmlFor={emailId}
                  className="block text-xs font-semibold text-[#3c4658] dark:text-slate-300"
                >
                  Email address
                </label>
                <input
                  id={emailId}
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="explorer@example.com"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#c7b58d] bg-[#fffdf7] px-3.5 text-sm text-[#171e2b] placeholder:text-[#7c8596] focus:border-[#8c661c] dark:border-slate-700 dark:bg-[#0a0f1c] dark:text-[#f1ede4] dark:placeholder:text-slate-500 dark:focus:border-[#d4af5f]"
                />
              </div>

              {mode !== 'reset' && (
                <div>
                  <label
                    htmlFor={passwordId}
                    className="block text-xs font-semibold text-[#3c4658] dark:text-slate-300"
                  >
                    Password
                  </label>
                  <input
                    id={passwordId}
                    type="password"
                    required
                    minLength={6}
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#c7b58d] bg-[#fffdf7] px-3.5 text-sm text-[#171e2b] placeholder:text-[#7c8596] focus:border-[#8c661c] dark:border-slate-700 dark:bg-[#0a0f1c] dark:text-[#f1ede4] dark:placeholder:text-slate-500 dark:focus:border-[#d4af5f]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#8c661c] px-4 py-2.5 text-sm font-semibold text-[#fffdf7] transition-colors hover:bg-[#755314] disabled:opacity-60 dark:bg-[#d4af5f] dark:text-[#070a12] dark:hover:bg-[#e1be73]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>
                  {busy
                    ? 'Please wait…'
                    : mode === 'signin'
                      ? 'Sign In with Email'
                      : mode === 'signup'
                        ? 'Create Shared Account'
                        : 'Send Password Reset Email'}
                </span>
              </button>
            </form>
          </div>
        )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
