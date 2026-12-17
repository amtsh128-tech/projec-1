import { redirect } from "next/navigation";

/**
 * Root route. The marketing landing page ships in Phase 2; for now the app
 * opens directly on the dashboard (protected-route redirects arrive with
 * Auth.js in Phase 4).
 *
 * `instant = false` exempts this pure-redirect route from Cache Components'
 * instant-navigation validation, which otherwise misreports the intentional
 * NEXT_REDIRECT as a render error (next.js#99998).
 */
export const instant = false;

export default function Home() {
  redirect("/dashboard");
}
