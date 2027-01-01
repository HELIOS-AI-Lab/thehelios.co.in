import { useSyncExternalStore } from 'react';
import { siteConfig } from '@/lib/site';

/*
 * The app will set `helios_signed_in=1` for .heliosailabs.com at sign-in and remove it at
 * sign-out. It only says that someone is signed in; it gives no access. Until the app runs on
 * portfolio.heliosailabs.com the cookie cannot reach this site, so the button says "Sign in";
 * the app's sign-in page sends people who are already signed in straight to their portfolio.
 */
const signedIn = () => /(?:^|;\s*)helios_signed_in=1(?:;|$)/.test(document.cookie);

// Signing in or out happens in the app, so look again when the visitor comes back
function subscribe(check: () => void) {
  window.addEventListener('focus', check);
  document.addEventListener('visibilitychange', check);
  return () => {
    window.removeEventListener('focus', check);
    document.removeEventListener('visibilitychange', check);
  };
}

export default function AppLink({ className = '' }: { className?: string }) {
  const inApp = useSyncExternalStore(subscribe, signedIn, () => false);
  return (
    <a
      href={siteConfig.product.url + (inApp ? 'app/dashboard' : 'login')}
      className={`inline-flex h-11 min-w-[104px] items-center justify-center rounded-lg bg-accent-500 px-5 text-[15px] font-semibold text-primary-700 transition-colors duration-200 hover:bg-accent-400 active:bg-accent-300 ${className}`}
    >
      {inApp ? 'Portfolio' : 'Sign in'}
    </a>
  );
}
