import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
const apiKey = process.env.OPENAI_API_KEY;

let openai: OpenAI | null = null;
if (apiKey) {
  openai = new OpenAI({ apiKey });
} else {
  console.warn("[OpenAI] OPENAI_API_KEY not set. Summaries will be empty.");
}

export async function summarizeText(text: string): Promise<string> {
  if (!openai) return "";
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content:
          "You are a medical scribe assistant that summarizes doctor notes.",
      },
      { role: "user", content: `Summarize the following note:\n${text}` },
    ],
    temperature: 0.3,
    max_tokens: 150,
  });
  return completion.choices[0].message.content?.trim() ?? "";
}
