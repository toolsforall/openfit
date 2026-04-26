export type GoalUnit = "calories" | "protein" | "carbs" | "fat" | "water";

export type MealSlot = "breakfast" | "lunch" | "dinner" | "snack";

export interface SessionUser {
  email: string;
  displayName: string;
}

export interface MacroGoal {
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
}

export interface UserProfile {
  displayName: string;
  timezone: string;
  heightCm: number | null;
  currentWeightKg: number | null;
  targetWeightKg: number | null;
  goal: MacroGoal;
  waterTargetMl: number;
  onboardedAt: string;
}

export interface DashboardSnapshot {
  date: string;
  caloriesConsumed: number;
  caloriesTarget: number;
  proteinConsumed: number;
  proteinTarget: number;
  waterMl: number;
  streakDays: number;
}

export interface FoodLogDraft {
  foodId: string;
  mealSlot: MealSlot;
  servingAmount: number;
  servingUnit: string;
  loggedAt: string;
}

export interface FoodRecord {
  id: string;
  name: string;
  brandName?: string;
  caloriesPerServing: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  servingLabel: string;
  barcode?: string;
  source: "usda" | "openfoodfacts" | "community";
  verificationTier: 0 | 1 | 2;
}

export interface FoodLogEntry extends FoodLogDraft {
  id: string;
  foodName: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
}
