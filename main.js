import "dotenv/config";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL_NAME = process.env.MODEL_NAME;
const API_BASE_URL = process.env.API_BASE_URL;

async function generateResponse(userPrompt) {
  if (!OPENROUTER_API_KEY) {
    throw new Error(
      "OPENROUTER_API_KEY is missing. Please add it to your .env file.",
    );
  }

  if (!MODEL_NAME) {
    throw new Error("MODEL_NAME is missing. Please add it to your .env file.");
  }

  if (!API_BASE_URL) {
    throw new Error(
      "API_BASE_URL is missing. Please add it to your .env file.",
    );
  }

  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL_NAME,
      messages: [
        {
          role: "user",
          content: userPrompt,
        },
      ],
      max_tokens: 500,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error?.message || "Failed to get response from OpenRouter API.",
    );
  }

  return data.choices[0].message.content;
}

const prompt = process.argv.slice(2).join(" ");

if (!prompt) {
  console.log('Usage: node main.js "Your prompt here"');
  process.exit(1);
}

try {
  const result = await generateResponse(prompt);
  console.log(result);
} catch (error) {
  console.error("Error:", error.message);
  process.exit(1);
}
