// Kitchen Perfumery: an original inspired-by La Vie Est Belle recipe.
// Built only from its public notes; not the proprietary formula.
// Writes one short recipe (under the 800-character gate) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// Design choices for a first-timer:
// - A 30.0 g batch: big enough that every amount is weighable on a
//   0.1 g kitchen scale, small enough to waste little if it misses.
// - Concentrate is 9.6 g (32%) in 20.4 g perfumer's alcohol, a strong
//   eau de parfum strength that still sprays and mixes easily.
// - Base leads (praline + vanilla = the sweet gourmand heart of the
//   inspiration), iris keeps it powdery, patchouli stays low so it
//   grounds without turning earthy, and the fruity top is lightest
//   because it flashes off first.
const recipe = `Sweet Iris — an original blend inspired by La Vie Est Belle, from its public notes only.
Makes 30.0 g. With a 0.1 g scale, weigh fragrance oils into a clean glass bottle:
Top: blackcurrant 0.6 g, pear 0.9 g
Heart: iris 1.2 g, jasmine 1.2 g, orange blossom 0.9 g
Base: praline 1.5 g, vanilla 1.8 g, patchouli 0.6 g, tonka bean 0.9 g
Perfumer's alcohol: 20.4 g
1. Add base, then heart, then top; swirl 30 seconds.
2. Pour in the alcohol, cap, and shake gently for 1 minute.
3. Macerate 14 days in a dark, cool cupboard, shaking once a day; rest 2 more days, then decant into a spray bottle.
Safety: patch-test one drop on your inner elbow, wait 24 hours, and do not use it if your skin reacts.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
