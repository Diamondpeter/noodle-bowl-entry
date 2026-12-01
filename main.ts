// One Pack, One Seriously Upgraded Bowl
// make.fun bounty u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// Entry program: writes one complete upgraded instant-noodle recipe for a
// single pack to /output/entry.txt. The gate allows 1-1000 UTF-8 characters,
// so the recipe below is kept just under 1000 characters, with every amount
// exact, steps timed with heat levels, two variations and three tips.
// Run: node main.ts  (Node 22+; the grader runs Node 22.23.4)

import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `One-Pack Miso Butter Noodles
BROTH BOOST (1 pack, 85g): 1 tsp white miso, 1 tsp butter, 1 tsp chilli crisp, 1 tsp lime juice, 1/2 tsp soy sauce, 1/4 tsp sugar; into the pack seasoning with 400ml water.
PROTEIN: 1 egg. VEG: 1 spring onion, sliced; 30g spinach. TOPPINGS: 1 tsp sesame seeds, 1 tsp crispy garlic, lime zest.
1. Boil 400ml water on high heat. Stir in seasoning, miso, butter, chilli crisp, lime juice, soy sauce, sugar; 1 min until miso melts.
2. Add noodles, medium-high heat, 3 min, loosening with chopsticks.
3. Crack in the egg, cover, low heat, 3 min, until yolk is jammy.
4. Stir in spinach 30 sec until wilted. Serve at once, topped with spring onion, sesame, garlic, lime zest.
VARIATIONS: (1) Swap egg for 60g mushrooms, fried 2 min in butter. (2) Swap lime for rice vinegar, add 1 tsp peanut butter.
TIPS: (1) Use exactly 400ml water; more thins the broth. (2) Eat within 5 min; noodles drink broth fast. (3) Break the egg only at the table — its yolk enriches the broth.`;

// The grader reads /output/entry.txt, so create the folder first, then write.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${[...recipe].length} characters).`);
