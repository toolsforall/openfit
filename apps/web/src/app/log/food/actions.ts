"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addFoodLogEntry, buildFoodEntry, findFoodById, getSessionUser, mealSlots } from "@/lib/openfit-store";

export async function addFoodEntryAction(formData: FormData) {
  const session = await getSessionUser();
  if (!session) {
    redirect("/auth/sign-in");
  }

  const foodId = String(formData.get("foodId") ?? "");
  const mealSlot = String(formData.get("mealSlot") ?? "breakfast");
  const servingAmount = Number(formData.get("servingAmount") ?? 1);
  const loggedAt = String(formData.get("loggedAt") ?? new Date().toISOString());

  const food = findFoodById(foodId);
  const isKnownMealSlot = mealSlots.includes(mealSlot as (typeof mealSlots)[number]);

  if (!food || !isKnownMealSlot || !Number.isFinite(servingAmount) || servingAmount <= 0) {
    redirect("/log/food?error=invalid-entry");
  }

  await addFoodLogEntry(
    buildFoodEntry({
      food,
      mealSlot: mealSlot as (typeof mealSlots)[number],
      servingAmount,
      loggedAt
    })
  );

  revalidatePath("/dashboard");
  revalidatePath("/log/food");
  redirect("/log/food?success=1");
}
