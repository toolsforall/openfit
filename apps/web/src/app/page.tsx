import Link from "next/link";
import { Card } from "@openfit/ui";
import { getSessionUser, getUserProfile } from "@/lib/openfit-store";

const routes = [
  { href: "/auth/sign-in", label: "Auth" },
  { href: "/onboarding", label: "Onboarding" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/log/food", label: "Food log" }
] as const;

export default async function HomePage() {
  const [session, profile] = await Promise.all([getSessionUser(), getUserProfile()]);

  return (
    <main className="shell">
      <section className="hero">
        <span className="pill">{session ? `Signed in as ${session.displayName}` : "Mission-aligned scaffold"}</span>
        <h1>OpenFit starts with a calm, fast core.</h1>
        <p>
          This repo is organized around the source packet and the kickoff prompt:
          repo structure, schema, auth, onboarding, dashboard, and food logging.
        </p>
        <nav className="nav">
          {routes.map((route) => (
            <Link key={route.href} href={route.href} className={route.href === "/dashboard" ? "cta primary" : "cta"}>
              {route.label}
            </Link>
          ))}
        </nav>
      </section>

      <section className="grid two">
        <Card title="Why this shape" eyebrow="Architecture">
          <p>
            The packet calls for a TypeScript monorepo with web, mobile, PostgreSQL, Prisma,
            and API-first design. The scaffold sets those seams now so feature work stays focused.
          </p>
        </Card>
        <Card title={profile ? "Current state" : "Next implementation pass"} eyebrow="Kickoff">
          <p>
            {profile
              ? `Onboarding is saved for ${profile.displayName}, and the dashboard plus food log routes are ready for live use.`
              : "Wire production auth, connect dashboard queries to Prisma, and turn the food log route into search plus barcode plus quick-add flows."}
          </p>
        </Card>
      </section>
    </main>
  );
}
