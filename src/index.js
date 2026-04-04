import readlineSync from "readline-sync";
import { processInput } from "./core/engine.js";
import { formatOutput } from "./utils/formatter.js";
import config from "../config/settings.json" assert { type: "json" };

console.log("🌸 Kirana AI is now running! Type 'exit' to quit.\n");

while (true) {
  const input = readlineSync.question("You: ");

  if (input.toLowerCase() === "exit") {
    console.log("🌸 Kirana: Bye! It was fun talking with you 💫");
    break;
  }

  const response = processInput(input, config);
  console.log(formatOutput(response));
}
