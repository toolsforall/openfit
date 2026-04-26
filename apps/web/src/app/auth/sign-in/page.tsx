import Link from "next/link";
import { Card } from "@openfit/ui";
import { signInAction } from "./actions";

export default function SignInPage() {
  return (
    <main>
      <section className="hero">
        <span className="pill">Auth entry point</span>
        <h1>Sign in without friction.</h1>
        <p>
          The MVP packet includes auth as a first milestone. This route is the home for email-first
          sign-in, passkeys, and hosted sync access once the provider decision is made.
        </p>
      </section>

      <div className="grid two">
        <Card title="Start a local session" eyebrow="M1">
          <form action={signInAction} className="form-card">
            <div className="field">
              <label htmlFor="displayName">Display name</label>
              <input id="displayName" name="displayName" placeholder="Chris" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="button-row">
              <button className="button primary" type="submit">
                Continue
              </button>
            </div>
          </form>
        </Card>
        <Card title="Next step" eyebrow="Implementation">
          <p>
            This uses a cookie-backed starter session so the rest of the kickoff flow works now.
            The production replacement is a real provider with passkeys or magic links.
          </p>
          <p className="muted">
            Continue to <Link href="/onboarding">onboarding</Link> after sign-in.
          </p>
        </Card>
      </div>
    </main>
  );
}
