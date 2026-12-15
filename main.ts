// The Fridge Texts at 3AM
// One short line: the text a fridge sends its owner at 3am.
// The joke is the witness, not the food: the pickles have watched
// the owner drift back to the open door three times tonight, in
// their underwear, so the fridge can say out loud what both of
// them already know — this was never about hunger. One detail,
// no second joke competing with the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "hey. 3am. the pickles have seen you in your underwear three times tonight. we're past pretending it's about hunger.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message, "utf8");
