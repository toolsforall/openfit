import { Card } from "@openfit/ui";
import { redirect } from "next/navigation";
import { completeOnboardingAction } from "./actions";
import { getSessionUser, getUserProfile } from "@/lib/openfit-store";

export default async function OnboardingPage() {
  const [session, profile] = await Promise.all([getSessionUser(), getUserProfile()]);

  if (!session) {
    redirect("/auth/sign-in");
  }

  return (
    <main className="stack">
      <section className="hero">
        <span className="pill">Onboarding flow</span>
        <h1>Set goals in under a minute.</h1>
        <p>
          The product packet emphasizes calm, one-handed mobile UX. This route will become the
          short setup flow that creates profile and goal records from the schema.
        </p>
      </section>

      <Card title="Your starting plan" eyebrow="Profile + goals">
        <form action={completeOnboardingAction} className="form-card">
          <div className="field-grid">
            <div className="field">
              <label htmlFor="displayName">Display name</label>
              <input id="displayName" name="displayName" defaultValue={profile?.displayName ?? session.displayName} required />
            </div>
            <div className="field">
              <label htmlFor="timezone">Timezone</label>
              <input id="timezone" name="timezone" defaultValue={profile?.timezone ?? "America/New_York"} required />
            </div>
            <div className="field">
              <label htmlFor="heightCm">Height (cm)</label>
              <input id="heightCm" name="heightCm" type="number" min="0" step="0.1" defaultValue={profile?.heightCm ?? ""} />
            </div>
            <div className="field">
              <label htmlFor="currentWeightKg">Current weight (kg)</label>
              <input id="currentWeightKg" name="currentWeightKg" type="number" min="0" step="0.1" defaultValue={profile?.currentWeightKg ?? ""} />
            </div>
            <div className="field">
              <label htmlFor="targetWeightKg">Target weight (kg)</label>
              <input id="targetWeightKg" name="targetWeightKg" type="number" min="0" step="0.1" defaultValue={profile?.targetWeightKg ?? ""} />
            </div>
            <div className="field">
              <label htmlFor="waterTargetMl">Water goal (ml)</label>
              <input id="waterTargetMl" name="waterTargetMl" type="number" min="0" step="100" defaultValue={profile?.waterTargetMl ?? 2500} />
            </div>
            <div className="field">
              <label htmlFor="calories">Calories target</label>
              <input id="calories" name="calories" type="number" min="0" step="10" defaultValue={profile?.goal.calories ?? 2100} />
            </div>
            <div className="field">
              <label htmlFor="proteinGrams">Protein (g)</label>
              <input id="proteinGrams" name="proteinGrams" type="number" min="0" step="1" defaultValue={profile?.goal.proteinGrams ?? 150} />
            </div>
            <div className="field">
              <label htmlFor="carbsGrams">Carbs (g)</label>
              <input id="carbsGrams" name="carbsGrams" type="number" min="0" step="1" defaultValue={profile?.goal.carbsGrams ?? 220} />
            </div>
            <div className="field">
              <label htmlFor="fatGrams">Fat (g)</label>
              <input id="fatGrams" name="fatGrams" type="number" min="0" step="1" defaultValue={profile?.goal.fatGrams ?? 70} />
            </div>
          </div>
          <div className="button-row">
            <button className="button primary" type="submit">
              Save profile
            </button>
          </div>
        </form>
      </Card>
    </main>
  );
}
