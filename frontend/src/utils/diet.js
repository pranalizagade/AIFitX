import foods from "../data/foods.json";

export function generateDiet(category) {
  let goal;

  if (category === "Underweight") goal = "weight_gain";
  else if (category === "Overweight") goal = "weight_loss";
  else goal = "maintain";

  const filtered = foods.filter((f) => f.goal === goal);

  return {
    breakfast: filtered.find((f) => f.type === "breakfast"),
    lunch: filtered.find((f) => f.type === "lunch"),
    dinner: filtered.find((f) => f.type === "dinner"),
    snack: filtered.find((f) => f.type === "snack"),
  };
}