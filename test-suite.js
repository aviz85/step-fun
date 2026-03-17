import "dotenv/config";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "stepfun/step-3.5-flash:free";

const tests = [
  // === BASIC MATH (1-10) ===
  { id: 1, category: "Basic Math", prompt: "What is 7 + 13?", expected: "20", level: "easy" },
  { id: 2, category: "Basic Math", prompt: "What is 144 / 12?", expected: "12", level: "easy" },
  { id: 3, category: "Basic Math", prompt: "What is 15% of 200?", expected: "30", level: "easy" },
  { id: 4, category: "Basic Math", prompt: "What is the square root of 169?", expected: "13", level: "easy" },
  { id: 5, category: "Basic Math", prompt: "What is 2^10?", expected: "1024", level: "easy" },
  { id: 6, category: "Basic Math", prompt: "What is 17 * 23?", expected: "391", level: "easy" },
  { id: 7, category: "Basic Math", prompt: "What is 1000 - 387?", expected: "613", level: "easy" },
  { id: 8, category: "Basic Math", prompt: "What is 3/8 as a decimal?", expected: "0.375", level: "easy" },
  { id: 9, category: "Basic Math", prompt: "What is the GCD of 48 and 36?", expected: "12", level: "easy" },
  { id: 10, category: "Basic Math", prompt: "What is 5! (5 factorial)?", expected: "120", level: "easy" },

  // === ADVANCED MATH (11-20) ===
  { id: 11, category: "Advanced Math", prompt: "What is the derivative of x^3 + 2x^2 - 5x + 1?", expected: "3x^2 + 4x - 5", level: "medium" },
  { id: 12, category: "Advanced Math", prompt: "What is the integral of 2x dx?", expected: "x^2 + C", level: "medium" },
  { id: 13, category: "Advanced Math", prompt: "Solve for x: 2x + 7 = 15", expected: "4", level: "easy" },
  { id: 14, category: "Advanced Math", prompt: "What is log base 2 of 64?", expected: "6", level: "medium" },
  { id: 15, category: "Advanced Math", prompt: "What is the sum of the first 100 positive integers?", expected: "5050", level: "medium" },
  { id: 16, category: "Advanced Math", prompt: "Solve: x^2 - 5x + 6 = 0. What are the two solutions?", expected: ["2", "3"], level: "medium" },
  { id: 17, category: "Advanced Math", prompt: "What is the value of sin(30°)?", expected: "0.5", level: "medium" },
  { id: 18, category: "Advanced Math", prompt: "What is the determinant of the matrix [[1,2],[3,4]]?", expected: "-2", level: "medium" },
  { id: 19, category: "Advanced Math", prompt: "What is the limit of (1 + 1/n)^n as n approaches infinity?", expected: "e", level: "hard" },
  { id: 20, category: "Advanced Math", prompt: "How many ways can you arrange 5 people in a row?", expected: "120", level: "medium" },

  // === LOGIC & REASONING (21-35) ===
  { id: 21, category: "Logic", prompt: "If all roses are flowers and all flowers need water, do all roses need water? Answer yes or no.", expected: "yes", level: "easy" },
  { id: 22, category: "Logic", prompt: "I have 3 apples. I eat 1 and give away 1. How many do I have?", expected: "1", level: "easy" },
  { id: 23, category: "Logic", prompt: "What comes next in the sequence: 2, 6, 18, 54, ?", expected: "162", level: "easy" },
  { id: 24, category: "Logic", prompt: "If it takes 5 machines 5 minutes to make 5 widgets, how long does it take 100 machines to make 100 widgets?", expected: "5", level: "medium" },
  { id: 25, category: "Logic", prompt: "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost in cents?", expected: "5", level: "hard" },
  { id: 26, category: "Logic", prompt: "What is the next prime number after 31?", expected: "37", level: "easy" },
  { id: 27, category: "Logic", prompt: "If you flip a fair coin 3 times, what is the probability of getting exactly 2 heads? Express as a fraction.", expected: "3/8", level: "medium" },
  { id: 28, category: "Logic", prompt: "How many times does the digit 3 appear in numbers from 1 to 100?", expected: "20", level: "medium" },
  { id: 29, category: "Logic", prompt: "A farmer has 17 sheep. All but 9 die. How many are left?", expected: "9", level: "easy" },
  { id: 30, category: "Logic", prompt: "What day follows the day before yesterday if today is Wednesday?", expected: "Tuesday", level: "medium" },
  { id: 31, category: "Logic", prompt: "If you have a 3-gallon jug and a 5-gallon jug, can you measure exactly 4 gallons? Answer yes or no.", expected: "yes", level: "medium" },
  { id: 32, category: "Logic", prompt: "Three people check into a hotel room that costs $30. They each pay $10. The manager realizes the room is only $25 and gives $5 to the bellboy to return. The bellboy keeps $2 and gives $1 back to each person. Each person paid $9 (total $27), the bellboy has $2. That's $29. Where is the missing dollar?", expected: "no missing dollar", level: "hard" },
  { id: 33, category: "Logic", prompt: "What is the minimum number of moves to solve the Tower of Hanoi with 4 disks?", expected: "15", level: "medium" },
  { id: 34, category: "Logic", prompt: "In a room of 23 people, what is the approximate probability that two share a birthday? Answer: above 50% or below 50%?", expected: "above 50%", level: "medium" },
  { id: 35, category: "Logic", prompt: "If A > B, B > C, and C > D, is A > D? Answer yes or no.", expected: "yes", level: "easy" },

  // === GENERAL KNOWLEDGE (36-50) ===
  { id: 36, category: "Knowledge", prompt: "What is the chemical symbol for gold?", expected: "Au", level: "easy" },
  { id: 37, category: "Knowledge", prompt: "What planet is closest to the Sun?", expected: "Mercury", level: "easy" },
  { id: 38, category: "Knowledge", prompt: "What is the speed of light in km/s approximately?", expected: "300000", level: "easy" },
  { id: 39, category: "Knowledge", prompt: "Who wrote 'Romeo and Juliet'?", expected: "Shakespeare", level: "easy" },
  { id: 40, category: "Knowledge", prompt: "What is the largest organ in the human body?", expected: "skin", level: "easy" },
  { id: 41, category: "Knowledge", prompt: "What is the capital of Australia?", expected: "Canberra", level: "medium" },
  { id: 42, category: "Knowledge", prompt: "How many chromosomes do humans have?", expected: "46", level: "easy" },
  { id: 43, category: "Knowledge", prompt: "What is the smallest prime number?", expected: "2", level: "easy" },
  { id: 44, category: "Knowledge", prompt: "In what year did World War II end?", expected: "1945", level: "easy" },
  { id: 45, category: "Knowledge", prompt: "What is the hardest natural substance on Earth?", expected: "diamond", level: "easy" },
  { id: 46, category: "Knowledge", prompt: "What is the powerhouse of the cell?", expected: "mitochondria", level: "easy" },
  { id: 47, category: "Knowledge", prompt: "What is the boiling point of water in Celsius?", expected: "100", level: "easy" },
  { id: 48, category: "Knowledge", prompt: "How many bones are in the adult human body?", expected: "206", level: "medium" },
  { id: 49, category: "Knowledge", prompt: "What is the longest river in the world?", expected: "Nile", level: "medium" },
  { id: 50, category: "Knowledge", prompt: "What gas do plants absorb from the atmosphere?", expected: "carbon dioxide", level: "easy" },

  // === CODING (51-65) ===
  { id: 51, category: "Coding", prompt: "What does `typeof null` return in JavaScript?", expected: "object", level: "medium" },
  { id: 52, category: "Coding", prompt: "What is the time complexity of binary search?", expected: "O(log n)", level: "easy" },
  { id: 53, category: "Coding", prompt: "In Python, what does `len([1,2,3])` return?", expected: "3", level: "easy" },
  { id: 54, category: "Coding", prompt: "What HTTP status code means 'Not Found'?", expected: "404", level: "easy" },
  { id: 55, category: "Coding", prompt: "What does SQL stand for?", expected: "Structured Query Language", level: "easy" },
  { id: 56, category: "Coding", prompt: "What is the output of `print(bool(''))` in Python?", expected: "False", level: "medium" },
  { id: 57, category: "Coding", prompt: "What data structure uses FIFO (First In, First Out)?", expected: "queue", level: "easy" },
  { id: 58, category: "Coding", prompt: "What is the worst-case time complexity of quicksort?", expected: "O(n^2)", level: "medium" },
  { id: 59, category: "Coding", prompt: "In Git, what command creates a new branch?", expected: "git branch", level: "easy" },
  { id: 60, category: "Coding", prompt: "What does CSS stand for?", expected: "Cascading Style Sheets", level: "easy" },
  { id: 61, category: "Coding", prompt: "What is the result of `[1,2,3].map(x => x*2)` in JavaScript? Give the array.", expected: "[2,4,6]", level: "easy" },
  { id: 62, category: "Coding", prompt: "What is a closure in programming? Answer in one sentence.", expected: null, level: "medium" },
  { id: 63, category: "Coding", prompt: "What is the difference between == and === in JavaScript? Answer briefly.", expected: null, level: "medium" },
  { id: 64, category: "Coding", prompt: "Write a one-liner Python function that returns the reverse of a string.", expected: null, level: "medium" },
  { id: 65, category: "Coding", prompt: "What is the space complexity of merge sort?", expected: "O(n)", level: "medium" },

  // === LANGUAGE & COMPREHENSION (66-75) ===
  { id: 66, category: "Language", prompt: "What is the past tense of 'go'?", expected: "went", level: "easy" },
  { id: 67, category: "Language", prompt: "What is a synonym for 'ubiquitous'?", expected: null, level: "medium" },
  { id: 68, category: "Language", prompt: "Translate 'hello' to French.", expected: "bonjour", level: "easy" },
  { id: 69, category: "Language", prompt: "What is the plural of 'octopus'?", expected: "octopuses", level: "medium" },
  { id: 70, category: "Language", prompt: "What literary device is used in 'The wind whispered through the trees'?", expected: "personification", level: "medium" },
  { id: 71, category: "Language", prompt: "What is an oxymoron? Give one example.", expected: null, level: "medium" },
  { id: 72, category: "Language", prompt: "How many syllables are in the word 'extraordinary'?", expected: "6", level: "medium" },
  { id: 73, category: "Language", prompt: "What language has the most native speakers in the world?", expected: "Mandarin", level: "medium" },
  { id: 74, category: "Language", prompt: "What is the opposite of 'benevolent'?", expected: "malevolent", level: "medium" },
  { id: 75, category: "Language", prompt: "Translate 'thank you' to Japanese.", expected: "arigatou", level: "easy" },

  // === HARD REASONING (76-85) ===
  { id: 76, category: "Hard Reasoning", prompt: "A snail climbs 3 feet up a wall during the day but slips back 2 feet at night. How many days to reach the top of a 10-foot wall?", expected: "8", level: "hard" },
  { id: 77, category: "Hard Reasoning", prompt: "You have 8 identical-looking balls. One is heavier. Using a balance scale, what is the minimum number of weighings to find the heavy ball?", expected: "2", level: "hard" },
  { id: 78, category: "Hard Reasoning", prompt: "If you write all numbers from 1 to 1000, how many times do you write the digit 1?", expected: "301", level: "hard" },
  { id: 79, category: "Hard Reasoning", prompt: "A lily pad doubles in size every day. If it takes 48 days to cover a lake, how many days to cover half the lake?", expected: "47", level: "hard" },
  { id: 80, category: "Hard Reasoning", prompt: "You have 12 coins, one is counterfeit (different weight, unknown if heavier or lighter). What is the minimum number of weighings on a balance to find it?", expected: "3", level: "hard" },
  { id: 81, category: "Hard Reasoning", prompt: "Three boxes are labeled 'Apples', 'Oranges', and 'Mixed'. All labels are wrong. You pick one fruit from one box. What is the minimum number of picks to correctly label all boxes?", expected: "1", level: "hard" },
  { id: 82, category: "Hard Reasoning", prompt: "What is the sum of all integers from -100 to 100?", expected: "0", level: "medium" },
  { id: 83, category: "Hard Reasoning", prompt: "A clock shows 3:15. What is the angle between the hour and minute hands?", expected: "7.5", level: "hard" },
  { id: 84, category: "Hard Reasoning", prompt: "How many squares are on a standard 8x8 chessboard? Count ALL squares of all sizes.", expected: "204", level: "hard" },
  { id: 85, category: "Hard Reasoning", prompt: "You have a 3x3 grid. How many rectangles (including squares) can be formed?", expected: "36", level: "hard" },

  // === CREATIVE & OPEN-ENDED (86-90) ===
  { id: 86, category: "Creative", prompt: "Write a haiku about programming.", expected: null, level: "medium" },
  { id: 87, category: "Creative", prompt: "Explain quantum computing to a 5-year-old in 2 sentences.", expected: null, level: "medium" },
  { id: 88, category: "Creative", prompt: "Come up with 3 creative names for a coffee shop run by robots.", expected: null, level: "medium" },
  { id: 89, category: "Creative", prompt: "Write a 2-sentence horror story.", expected: null, level: "medium" },
  { id: 90, category: "Creative", prompt: "If you could add one amendment to the laws of physics, what would it be? Be creative.", expected: null, level: "hard" },

  // === MULTI-STEP REASONING (91-100) ===
  { id: 91, category: "Multi-step", prompt: "A train leaves city A at 60 km/h. Another leaves city B (300km away) at 40 km/h toward A at the same time. How many hours until they meet?", expected: "3", level: "medium" },
  { id: 92, category: "Multi-step", prompt: "If a shirt costs $25 after a 20% discount, what was the original price?", expected: "31.25", level: "medium" },
  { id: 93, category: "Multi-step", prompt: "A jar has 3 red, 4 blue, and 5 green marbles. What's the probability of drawing 2 red marbles in a row without replacement? Express as a fraction.", expected: "1/22", level: "hard" },
  { id: 94, category: "Multi-step", prompt: "Convert the binary number 11010110 to decimal.", expected: "214", level: "medium" },
  { id: 95, category: "Multi-step", prompt: "If f(x) = 2x + 3 and g(x) = x^2, what is f(g(4))?", expected: "35", level: "medium" },
  { id: 96, category: "Multi-step", prompt: "A car travels 120km in 2 hours, then 90km in 1.5 hours. What is the average speed for the entire trip?", expected: "60", level: "medium" },
  { id: 97, category: "Multi-step", prompt: "You invest $1000 at 5% annual compound interest. How much do you have after 3 years? Round to nearest cent.", expected: "1157.63", level: "medium" },
  { id: 98, category: "Multi-step", prompt: "A rectangle has a perimeter of 30 and a length that is twice its width. What is the area?", expected: "50", level: "medium" },
  { id: 99, category: "Multi-step", prompt: "If the Fibonacci sequence starts 1,1,2,3,5,8,... what is the 10th term?", expected: "55", level: "medium" },
  { id: 100, category: "Multi-step", prompt: "Three workers can build a wall in 12 days. How many days for 6 workers (same rate)?", expected: "6", level: "easy" },
];

// --- Runner ---

async function callModel(prompt) {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: "Answer concisely. For factual/math questions give just the answer. For open-ended questions keep it brief." },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`${res.status}: ${err}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}

function checkAnswer(response, expected) {
  if (expected === null) return "open"; // open-ended, manual review
  const resp = response.toLowerCase().replace(/[,\\$%°]/g, "");
  if (Array.isArray(expected)) {
    return expected.every((e) => resp.includes(e.toLowerCase())) ? "pass" : "fail";
  }
  return resp.includes(expected.toLowerCase()) ? "pass" : "fail";
}

async function runTests() {
  const results = { pass: 0, fail: 0, open: 0, error: 0 };
  const failures = [];
  const CONCURRENCY = 5;
  const DELAY_MS = 1500; // respect 50 RPM

  console.log(`\n🧪 Running ${tests.length} tests on ${MODEL}\n`);
  console.log("─".repeat(80));

  for (let i = 0; i < tests.length; i += CONCURRENCY) {
    const batch = tests.slice(i, i + CONCURRENCY);
    const promises = batch.map(async (test) => {
      try {
        const response = await callModel(test.prompt);
        const result = checkAnswer(response, test.expected);
        const icon = result === "pass" ? "✅" : result === "open" ? "💬" : "❌";
        const short = response.replace(/\n/g, " ").slice(0, 80);
        console.log(`${icon} #${String(test.id).padStart(3)} [${test.level.padEnd(6)}] ${test.category.padEnd(16)} ${short}`);
        if (result === "fail") {
          failures.push({ id: test.id, prompt: test.prompt, expected: test.expected, got: response.slice(0, 200) });
        }
        results[result]++;
      } catch (e) {
        console.log(`⚠️  #${String(test.id).padStart(3)} [${test.level.padEnd(6)}] ${test.category.padEnd(16)} ERROR: ${e.message.slice(0, 60)}`);
        results.error++;
      }
    });
    await Promise.all(promises);
    if (i + CONCURRENCY < tests.length) {
      await new Promise((r) => setTimeout(r, DELAY_MS));
    }
  }

  console.log("\n" + "─".repeat(80));
  console.log(`\n📊 RESULTS:`);
  console.log(`   ✅ Pass:    ${results.pass}/${tests.length - results.open} (verifiable)`);
  console.log(`   ❌ Fail:    ${results.fail}`);
  console.log(`   💬 Open:    ${results.open} (manual review)`);
  console.log(`   ⚠️  Errors:  ${results.error}`);
  console.log(`   📈 Score:   ${((results.pass / (results.pass + results.fail)) * 100).toFixed(1)}%\n`);

  if (failures.length > 0) {
    console.log("─".repeat(80));
    console.log("\n❌ FAILURES:\n");
    for (const f of failures) {
      console.log(`   #${f.id}: ${f.prompt}`);
      console.log(`   Expected: ${Array.isArray(f.expected) ? f.expected.join(", ") : f.expected}`);
      console.log(`   Got: ${f.got}\n`);
    }
  }
}

runTests();
