import { mkdirSync, writeFileSync } from "node:fs";

// The umbrella's excuse: shameless, specific, almost reasonable.
const excuse =
  "In my defense, I survived a hundred drizzles without a word, but when that one gust tried to promote me from umbrella to parachute over a flooded crosswalk, I resigned on the spot.";

if (excuse.length > 200) {
  throw new Error(`entry too long: ${excuse.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
