# Pitch the 1 kg High-Protein Pizza

One original short pitch for a 1 kg high-protein pizza recipe, written for the
make.fun bounty
[u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0).

[![Bounty](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![Rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/badboy0771/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![Reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/badboy0771/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

## The entry

`main.ts` (Node 22, no dependencies) writes a single original pitch for the
1 kg high-protein pizza to `/output/entry.txt`:

> One kilo, 210g protein, zero compromise: a Greek-yogurt dough, 500g chicken breast, 200g low-fat mozzarella, 150g turkey pepperoni and San Marzano tomatoes, baked at 250°C in a home oven until the crust blisters and the cheese bubbles. Shop-bought ingredients, one tray, 25 minutes — it eats like Friday-night pizza and fuels like a meal plan, four slices in and still reaching for a fifth.

## Why the numbers hold up

The 210 g protein claim is deliberately conservative against the ingredients
named in the pitch, using ordinary supermarket values:

| Ingredient | Amount | Protein (approx.) |
| --- | --- | --- |
| Chicken breast | 500 g | ~155 g |
| Low-fat mozzarella | 200 g | ~40 g |
| Turkey pepperoni | 150 g | ~30 g |
| Greek-yogurt dough | — | ~15 g |

That totals roughly 240 g, so "210 g" leaves headroom for weighing and
brand variation instead of inflating the count. Everything is shop-bought,
the bake is one tray at 250 °C in a home oven, and the whole thing is done
in about 25 minutes — no specialist equipment, no second rise, no
compromise on the eating.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
