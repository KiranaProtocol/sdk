import { generateResponse } from "../personality/kirana.js";

export function processInput(input, config) {
  const context = {
    timestamp: new Date(),
    mood: "curious"
  };

  return generateResponse(input, context, config);
}
