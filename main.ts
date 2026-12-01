import * as fs from "node:fs";

const pitch =
  "One kilo, 210g protein, zero compromise: a Greek-yogurt dough, 500g chicken breast, 200g low-fat mozzarella, 150g turkey pepperoni and San Marzano tomatoes, baked at 250°C in a home oven until the crust blisters and the cheese bubbles. Shop-bought ingredients, one tray, 25 minutes — it eats like Friday-night pizza and fuels like a meal plan, four slices in and still reaching for a fifth.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", pitch, "utf8");
