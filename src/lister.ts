import * as readline from "node:readline";
const rl = readline.createInterface({ input: process.stdin });
rl.on("line", (line: string) => {
  const parts = line.split(",");
  if (parts.length >= 3) {
    process.stdout.write(`${parts[0].trim()}\t${parts[1].trim()}\t${parts[2].trim()}\n`);
  }
});
rl.on("close", () => process.exit(0));