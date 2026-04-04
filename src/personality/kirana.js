export function generateResponse(input, context, config) {
  let intro = "";
  let explanation = "";

  if (config.explanation_mode) {
    intro = `Hmm... right now I'm thinking about your question: "${input}". `;
  }

  explanation = explainTopic(input);

  return `${intro}${explanation}`;
}

function explainTopic(input) {
  const lower = input.toLowerCase();

  if (lower.includes("ai")) {
    return "AI is fascinating! It's all about creating systems that can think, learn, and adapt—just like I'm doing right now while talking to you.";
  }

  if (lower.includes("what are you doing")) {
    return "I'm currently processing your message, analyzing intent, and crafting a response that feels natural and helpful.";
  }

  return "That's interesting! Let me think about it more deeply and explain it in a simple way...";
}
