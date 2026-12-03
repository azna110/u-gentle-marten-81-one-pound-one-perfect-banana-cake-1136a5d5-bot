// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the recipe to /output/entry.txt (MAKEFUN_OUTPUT_DIR) and prints it.
// One pound each of flour, butter, sugar, eggs and very ripe bananas.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `One-Pound Banana Cake

Heat the oven to 180C (350F). Butter and flour a 23cm round tin.

Cream 1 lb (454g) soft butter with 1 lb (454g) sugar until pale, 4 minutes. Beat in 1 lb (454g) eggs, about 5 large, one at a time. Mash 1 lb (454g) very ripe bananas, black-spotted, and stir in with vanilla. Fold in 1 lb (454g) self-raising flour and 1 tsp baking powder until just combined.

Pour into the tin and bake 55-65 minutes until deep gold; a skewer comes out clean and the top springs back. Cool 10 minutes, then turn out. Slice warm: a tender buttery crumb, caramelised banana edges, and a smell like banana bread crossed with toffee.

Variations: fold in 100g dark chocolate chunks; or swap half the sugar for brown sugar and add 1 tsp cinnamon.

Tips: (1) use bananas black all over — under-ripe fruit gives a dry, bland crumb. (2) Stop folding once the flour vanishes, or the cake tunnels and sinks. (3) Bake low in the oven so the centre rises evenly, with no cracked dome.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(recipe);
