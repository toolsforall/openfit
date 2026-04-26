import { Card } from "@openfit/ui";
import { redirect } from "next/navigation";
import { signOutAction } from "@/app/auth/sign-in/actions";
import { buildDashboardSnapshot, getFoodLogEntries, getSessionUser, getUserProfile } from "@/lib/openfit-store";

export default async function DashboardPage() {
  const [session, profile, entries] = await Promise.all([getSessionUser(), getUserProfile(), getFoodLogEntries()]);

  if (!session) {
    redirect("/auth/sign-in");
  }

  const snapshot = buildDashboardSnapshot(entries, profile);

  return (
    <main className="stack">
      <section className="hero">
        <span className="pill">Dashboard</span>
        <h1>Today at a glance, {profile?.displayName ?? session.displayName}.</h1>
        <p>
          Dashboard is part of the kickoff mission, so the scaffold includes a clear surface for
          progress, streaks, and quick actions with live values from the starter store.
        </p>
        <div className="button-row">
          <form action={signOutAction}>
            <button className="button" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </section>

      <section className="grid two">
        <Card title="Daily energy" eyebrow={snapshot.date}>
          <div className="metric">
            <strong>{snapshot.caloriesConsumed}</strong>
            <span>{snapshot.caloriesTarget} kcal target</span>
          </div>
        </Card>
        <Card title="Protein" eyebrow="Macro progress">
          <div className="metric">
            <strong>{snapshot.proteinConsumed}g</strong>
            <span>{snapshot.proteinTarget}g target</span>
          </div>
        </Card>
        <Card title="Water" eyebrow="Hydration">
          <div className="metric">
            <strong>{snapshot.waterMl}ml</strong>
            <span>{profile?.waterTargetMl ?? 2500}ml target</span>
          </div>
        </Card>
        <Card title="Streak" eyebrow="Consistency">
          <div className="metric">
            <strong>{snapshot.streakDays} days</strong>
            <span>Use this for encouragement, not pressure</span>
          </div>
        </Card>
      </section>

      <section className="grid two">
        <Card title="Current goals" eyebrow="Onboarding">
          <p>
            {snapshot.caloriesTarget} kcal, {snapshot.proteinTarget}g protein, {profile?.goal.carbsGrams ?? 220}g carbs,{" "}
            {profile?.goal.fatGrams ?? 70}g fat.
          </p>
        </Card>
        <Card title="Quick path" eyebrow="Food logging">
          <p>Head to the food diary to add meals and see this dashboard update immediately.</p>
        </Card>
      </section>
    </main>
  );
}
