import LoginForm, { type DemoCredentials } from './components/LoginForm';

// Read the demo flag at request time, not at build time.
export const dynamic = 'force-dynamic';

/**
 * When SHOW_DEMO_CREDENTIALS=true (public demo deployments), the configured
 * admin credentials are passed to the client so the "Show Admin Credentials"
 * panel can display them. Otherwise nothing credential-related is sent.
 */
function getDemoCredentials(): DemoCredentials | null {
   const legacyUser = process.env.NEXT_PUBLIC_USERNAME;
   const legacyPass = process.env.NEXT_PUBLIC_PASSWORD;
   // Older demo deployments only set the legacy NEXT_PUBLIC_* names and always
   // showed them; keep that behaviour unless SHOW_DEMO_CREDENTIALS says otherwise.
   const flag = process.env.SHOW_DEMO_CREDENTIALS;
   const show =
      flag === 'true' ||
      (flag === undefined && !process.env.ADMIN_USERNAME && !!legacyUser);
   if (!show) return null;
   const username = process.env.ADMIN_USERNAME || legacyUser;
   const password = process.env.ADMIN_PASSWORD || legacyPass;
   if (!username || !password) return null;
   return { username, password };
}

export default function LoginPage() {
   return <LoginForm demoCredentials={getDemoCredentials()} />;
}
