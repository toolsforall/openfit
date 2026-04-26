import "server-only";

import { cookies } from "next/headers";
import {
  DashboardSnapshot,
  FoodLogEntry,
  FoodRecord,
  MacroGoal,
  MealSlot,
  SessionUser,
  UserProfile
} from "@openfit/types";

const SESSION_COOKIE = "openfit_session";
const PROFILE_COOKIE = "openfit_profile";
const FOOD_LOG_COOKIE = "openfit_food_logs";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 30
};

const defaultGoals: MacroGoal = {
  calories: 2100,
  proteinGrams: 150,
  carbsGrams: 220,
  fatGrams: 70
};

export const seedFoods: FoodRecord[] = [
  {
    id: "greek-yogurt",
    name: "Greek Yogurt",
    brandName: "Plain 2%",
    caloriesPerServing: 150,
    proteinGrams: 17,
    carbsGrams: 6,
    fatGrams: 4,
    servingLabel: "170 g cup",
    source: "usda",
    verificationTier: 2
  },
  {
    id: "oats",
    name: "Rolled Oats",
    caloriesPerServing: 190,
    proteinGrams: 7,
    carbsGrams: 32,
    fatGrams: 3.5,
    servingLabel: "50 g dry",
    source: "usda",
    verificationTier: 2
  },
  {
    id: "chicken-bowl",
    name: "Chicken Rice Bowl",
    caloriesPerServing: 540,
    proteinGrams: 42,
    carbsGrams: 49,
    fatGrams: 18,
    servingLabel: "1 bowl",
    barcode: "085239100222",
    source: "community",
    verificationTier: 1
  },
  {
    id: "banana",
    name: "Banana",
    caloriesPerServing: 105,
    proteinGrams: 1.3,
    carbsGrams: 27,
    fatGrams: 0.3,
    servingLabel: "1 medium",
    source: "usda",
    verificationTier: 2
  },
  {
    id: "protein-shake",
    name: "Protein Shake",
    brandName: "OpenFit Fuel",
    caloriesPerServing: 160,
    proteinGrams: 30,
    carbsGrams: 6,
    fatGrams: 2.5,
    servingLabel: "1 bottle",
    barcode: "008123450001",
    source: "openfoodfacts",
    verificationTier: 1
  }
];

export const mealSlots: MealSlot[] = ["breakfast", "lunch", "dinner", "snack"];

function safeJsonParse<T>(raw: string | undefined): T | null {
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}

function startOfToday() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}

export async function getSessionUser() {
  const store = await cookies();
  return safeJsonParse<SessionUser>(store.get(SESSION_COOKIE)?.value);
}

export async function setSessionUser(user: SessionUser) {
  const store = await cookies();
  store.set(SESSION_COOKIE, JSON.stringify(user), cookieOptions);
}

export async function clearSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(PROFILE_COOKIE);
  store.delete(FOOD_LOG_COOKIE);
}

export async function getUserProfile() {
  const store = await cookies();
  return safeJsonParse<UserProfile>(store.get(PROFILE_COOKIE)?.value);
}

export async function setUserProfile(profile: UserProfile) {
  const store = await cookies();
  store.set(PROFILE_COOKIE, JSON.stringify(profile), cookieOptions);
}

export async function getFoodLogEntries() {
  const store = await cookies();
  return safeJsonParse<FoodLogEntry[]>(store.get(FOOD_LOG_COOKIE)?.value) ?? [];
}

export async function addFoodLogEntry(entry: FoodLogEntry) {
  const store = await cookies();
  const current = safeJsonParse<FoodLogEntry[]>(store.get(FOOD_LOG_COOKIE)?.value) ?? [];
  const next = [entry, ...current].slice(0, 50);
  store.set(FOOD_LOG_COOKIE, JSON.stringify(next), cookieOptions);
}

export function findFoodById(foodId: string) {
  return seedFoods.find((food) => food.id === foodId) ?? null;
}

export function searchFoods(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return seedFoods;
  }

  return seedFoods.filter((food) => {
    const haystack = [food.name, food.brandName, food.barcode].filter(Boolean).join(" ").toLowerCase();
    return haystack.includes(normalized);
  });
}

export function buildFoodEntry(params: {
  food: FoodRecord;
  mealSlot: MealSlot;
  servingAmount: number;
  loggedAt: string;
}): FoodLogEntry {
  const factor = params.servingAmount;

  return {
    id: crypto.randomUUID(),
    foodId: params.food.id,
    foodName: params.food.name,
    mealSlot: params.mealSlot,
    servingAmount: params.servingAmount,
    servingUnit: params.food.servingLabel,
    loggedAt: params.loggedAt,
    calories: round(params.food.caloriesPerServing * factor),
    proteinGrams: round(params.food.proteinGrams * factor),
    carbsGrams: round(params.food.carbsGrams * factor),
    fatGrams: round(params.food.fatGrams * factor)
  };
}

export function getDefaultProfile(displayName: string): UserProfile {
  return {
    displayName,
    timezone: "America/New_York",
    heightCm: null,
    currentWeightKg: null,
    targetWeightKg: null,
    goal: defaultGoals,
    waterTargetMl: 2500,
    onboardedAt: new Date().toISOString()
  };
}

export function buildDashboardSnapshot(entries: FoodLogEntry[], profile: UserProfile | null): DashboardSnapshot {
  const today = startOfToday();
  const todaysEntries = entries.filter((entry) => new Date(entry.loggedAt) >= today);

  const totals = todaysEntries.reduce(
    (acc, entry) => {
      acc.calories += entry.calories;
      acc.protein += entry.proteinGrams;
      acc.water += 0;
      return acc;
    },
    { calories: 0, protein: 0, water: 0 }
  );

  return {
    date: new Date().toISOString().slice(0, 10),
    caloriesConsumed: round(totals.calories),
    caloriesTarget: profile?.goal.calories ?? defaultGoals.calories,
    proteinConsumed: round(totals.protein),
    proteinTarget: profile?.goal.proteinGrams ?? defaultGoals.proteinGrams,
    waterMl: totals.water,
    streakDays: todaysEntries.length > 0 ? 1 : 0
  };
}

export function groupEntriesByMeal(entries: FoodLogEntry[]) {
  const grouped = new Map<MealSlot, FoodLogEntry[]>();

  for (const slot of mealSlots) {
    grouped.set(slot, []);
  }

  for (const entry of entries) {
    grouped.get(entry.mealSlot)?.push(entry);
  }

  return grouped;
}
