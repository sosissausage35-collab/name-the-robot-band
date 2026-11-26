import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, under 200 characters.
// A robot band name plus a few words about their hit song.
const LINE =
  "The Rusty Bolts — hit single '404: Love Not Found', a dial-up power ballad about a toaster dumped for a smarter fridge.";

// Validation gate: exactly one line, non-empty, under 200 characters.
function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("LINE must not be empty.");
  }
  if (line.length > 200) {
    throw new Error(`LINE is ${line.length} characters; it must be under 200.`);
  }
  if (/\r|\n/.test(line)) {
    throw new Error("LINE must be a single line.");
  }
}

validateLine(LINE);

console.log(LINE);
console.log(`Characters: ${LINE.length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n");
console.log("Wrote /output/entry.txt");
