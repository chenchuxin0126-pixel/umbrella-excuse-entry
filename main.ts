import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "In my defense, I survived a hundred drizzles without a word, but when that one gust tried to promote me from umbrella to parachute over a flooded crosswalk, I resigned on the spot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
