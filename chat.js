import "dotenv/config";
import { createInterface } from "readline";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "stepfun/step-3.5-flash:free";

const messages = [];

async function chat(userMessage) {
  messages.push({ role: "user", content: userMessage });

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenRouter error ${res.status}: ${err}`);
  }

  const data = await res.json();
  const choice = data.choices[0];

  if (choice.message.reasoning_content) {
    console.log("\n💭 Reasoning:", choice.message.reasoning_content);
  }

  messages.push(choice.message);
  return choice.message.content;
}

const rl = createInterface({ input: process.stdin, output: process.stdout });

console.log(`Step 3.5 Flash (free) — 256K context, reasoning model`);
console.log(`Type your message. Ctrl+C to exit.\n`);

function prompt() {
  rl.question("You: ", async (input) => {
    if (!input.trim()) return prompt();
    try {
      const reply = await chat(input);
      console.log(`\nStep: ${reply}\n`);
    } catch (e) {
      console.error("Error:", e.message);
    }
    prompt();
  });
}

prompt();
