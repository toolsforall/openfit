"use server";

import { redirect } from "next/navigation";
import { getUserProfile, setSessionUser } from "@/lib/openfit-store";

export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const displayName = String(formData.get("displayName") ?? "").trim();

  if (!email || !displayName) {
    redirect("/auth/sign-in?error=missing-fields");
  }

  await setSessionUser({ email, displayName });

  const profile = await getUserProfile();
  if (!profile) {
    redirect("/onboarding");
  }

  redirect("/dashboard");
}

export async function signOutAction() {
  const { clearSession } = await import("@/lib/openfit-store");
  await clearSession();
  redirect("/");
}
