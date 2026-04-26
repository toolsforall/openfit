"use server";

import { redirect } from "next/navigation";
import { getDefaultProfile, getSessionUser, setUserProfile } from "@/lib/openfit-store";

function parseOptionalNumber(input: FormDataEntryValue | null) {
  const value = Number(input);
  return Number.isFinite(value) && value > 0 ? value : null;
}

export async function completeOnboardingAction(formData: FormData) {
  const session = await getSessionUser();

  if (!session) {
    redirect("/auth/sign-in");
  }

  const displayName = String(formData.get("displayName") ?? session.displayName).trim() || session.displayName;
  const base = getDefaultProfile(displayName);

  await setUserProfile({
    ...base,
    displayName,
    timezone: String(formData.get("timezone") ?? base.timezone),
    heightCm: parseOptionalNumber(formData.get("heightCm")),
    currentWeightKg: parseOptionalNumber(formData.get("currentWeightKg")),
    targetWeightKg: parseOptionalNumber(formData.get("targetWeightKg")),
    goal: {
      calories: Number(formData.get("calories")) || base.goal.calories,
      proteinGrams: Number(formData.get("proteinGrams")) || base.goal.proteinGrams,
      carbsGrams: Number(formData.get("carbsGrams")) || base.goal.carbsGrams,
      fatGrams: Number(formData.get("fatGrams")) || base.goal.fatGrams
    },
    waterTargetMl: Number(formData.get("waterTargetMl")) || base.waterTargetMl,
    onboardedAt: new Date().toISOString()
  });

  redirect("/dashboard");
}
