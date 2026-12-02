// One Pound, One Perfect Banana Cake — writes the recipe to the output dir
import { mkdirSync, writeFileSync } from "node:fs";

const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destDir, { recursive: true });
const cake = "1 lb (454g) each: flour, butter, sugar, eggs, very ripe bananas. Beat butter+sugar 3 min; add eggs one by one; fold in mashed bananas, then flour. Bake in lined 9in tin at 175C/350F for 55-60 min till skewer clean. Variations: (1) walnuts+cinnamon, (2) chocolate chips+orange zest. Tips: (1) black bananas = moist crumb, (2) room-temp eggs = even rise, (3) do not overmix = strong banana flavour.";
writeFileSync(`${destDir}/entry.txt`, cake + "\n");
