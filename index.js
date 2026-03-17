import "dotenv/config";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "stepfun/step-3.5-flash:free";

async function chat(messages) {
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

  // Show reasoning if present
  if (choice.message.reasoning_content) {
    console.log("\n💭 Reasoning:", choice.message.reasoning_content);
  }

  return choice.message.content;
}

// Quick test
const answer = await chat([
  { role: "user", content: "What is 25 * 37? Think step by step." },
]);

console.log("\n🤖 Answer:", answer);
