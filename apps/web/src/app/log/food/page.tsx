import { Card } from "@openfit/ui";
import { redirect } from "next/navigation";
import { addFoodEntryAction } from "./actions";
import { getFoodLogEntries, getSessionUser, groupEntriesByMeal, mealSlots, searchFoods } from "@/lib/openfit-store";

const mealLabels: Record<(typeof mealSlots)[number], string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snacks"
};

type FoodLogPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function FoodLogPage({ searchParams }: FoodLogPageProps) {
  const session = await getSessionUser();
  if (!session) {
    redirect("/auth/sign-in");
  }

  const params = (await searchParams) ?? {};
  const query = typeof params.q === "string" ? params.q : "";
  const foods = searchFoods(query);
  const entries = await getFoodLogEntries();
  const grouped = groupEntriesByMeal(entries);

  return (
    <main className="stack">
      <section className="hero">
        <span className="pill">Food diary</span>
        <h1>Log meals quickly, then move on.</h1>
        <p>
          Food logging is central to the MVP. This starter route is shaped for search, barcode scan,
          recent foods, and recipe logging once data flows are connected.
        </p>
      </section>

      <section className="grid two">
        <Card title="Add food" eyebrow="Quick actions">
          <form action={addFoodEntryAction} className="form-card">
            <div className="field-grid">
              <div className="field">
                <label htmlFor="foodId">Food</label>
                <select id="foodId" name="foodId" defaultValue={foods[0]?.id}>
                  {foods.map((food) => (
                    <option key={food.id} value={food.id}>
                      {food.name} · {food.caloriesPerServing} kcal · {food.servingLabel}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="mealSlot">Meal</label>
                <select id="mealSlot" name="mealSlot" defaultValue="breakfast">
                  {mealSlots.map((meal) => (
                    <option key={meal} value={meal}>
                      {mealLabels[meal]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="servingAmount">Servings</label>
                <input id="servingAmount" name="servingAmount" type="number" min="0.25" step="0.25" defaultValue="1" />
              </div>
            </div>
            <input type="hidden" name="loggedAt" value={new Date().toISOString()} />
            <div className="button-row">
              <button className="button primary" type="submit">
                Add entry
              </button>
            </div>
          </form>
        </Card>
        <Card title="Data strategy" eyebrow="Open datasets">
          <form className="form-card" action="/log/food" method="get">
            <div className="field">
              <label htmlFor="q">Search food catalog</label>
              <input id="q" name="q" defaultValue={query} placeholder="oats, yogurt, barcode..." />
            </div>
            <div className="button-row">
              <button className="button" type="submit">
                Search
              </button>
            </div>
          </form>
        </Card>
      </section>

      <section className="grid two">
        {mealSlots.map((meal) => (
          <Card key={meal} title={mealLabels[meal]} eyebrow="Meal slot">
            <div className="list">
              {(grouped.get(meal) ?? []).length === 0 ? (
                <p className="muted">No entries yet.</p>
              ) : (
                (grouped.get(meal) ?? []).map((entry) => (
                  <div key={entry.id} className="list-item">
                    <div>
                      <strong>{entry.foodName}</strong>
                      <div className="muted">
                        {entry.servingAmount} x {entry.servingUnit}
                      </div>
                    </div>
                    <strong>{entry.calories} kcal</strong>
                  </div>
                ))
              )}
            </div>
          </Card>
        ))}
      </section>

      <Card title="Catalog results" eyebrow={query ? `Search: ${query}` : "Starter foods"}>
        <div className="list">
          {foods.map((food) => (
            <div key={food.id} className="list-item">
              <div>
                <strong>{food.name}</strong>
                <div className="muted">
                  {food.brandName ? `${food.brandName} · ` : ""}
                  {food.servingLabel} · source: {food.source}
                </div>
              </div>
              <strong>{food.caloriesPerServing} kcal</strong>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
