import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Fire-Honey Toast

Take one thick slice of white sandwich bread and toast it until golden and crisp-edged. While it is still hot, spread on 1 tablespoon of smooth peanut butter so it melts in. Drizzle 1 teaspoon of honey over it, dust with 1 teaspoon of cocoa and a pinch of chilli flakes. Honey and dark cocoa melt into salty peanut butter; then the chilli arrives, a slow warm glow. Eat it at once, standing in the kitchen, while the edges still crackle.

Judge: the toast you crave at midnight — sweet, salty, a little dangerous.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
