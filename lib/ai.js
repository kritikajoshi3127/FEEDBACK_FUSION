import { GoogleGenerativeAI } from "@google/generative-ai";

const MODEL_NAME = process.env.GOOGLE_GENERATIVE_MODEL || "gemini-1.5-flash";

function getClient() {
  const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GOOGLE_API_KEY/GEMINI_API_KEY env var");
  }
  return new GoogleGenerativeAI(apiKey);
}

export async function generateFeedbackSummary(inputs, options = {}) {
  const { isAnonymous = true, maxThemes = 6 } = options;
  const client = getClient();
  const model = client.getGenerativeModel({ model: MODEL_NAME });

  const textItems = inputs
    .filter(Boolean)
    .map((x) => (typeof x === "string" ? x : x.content))
    .filter(Boolean);

  const prompt = [
    "You are an expert HR performance coach. Read the peer feedback below and produce:",
    "1) Strengths: 3-5 concise bullets",
    "2) Areas for Improvement: 3-5 concise bullets",
    "3) Overall sentiment tag: one of POSITIVE, NEUTRAL, NEGATIVE",
    "4) Themes: 3-6 short keywords/phrases",
    "Return strict JSON with keys: strengths, improvements, sentiment, themes.",
    "Feedback:\n" + textItems.map((t, i) => `#${i + 1}: ${t}`).join("\n\n"),
  ].join("\n\n");

  const result = await model.generateContent({ contents: [{ role: "user", parts: [{ text: prompt }] }] });
  const raw = result?.response?.text?.() ?? "{}";

  let parsed = {};
  try {
    parsed = JSON.parse(raw.replace(/^```json\n?|```$/g, "").trim());
  } catch (_) {
    parsed = { strengths: [], improvements: [], sentiment: "NEUTRAL", themes: [] };
  }

  const strengths = Array.isArray(parsed.strengths) ? parsed.strengths.slice(0, 5) : [];
  const improvements = Array.isArray(parsed.improvements) ? parsed.improvements.slice(0, 5) : [];
  const sentiment = typeof parsed.sentiment === "string" ? parsed.sentiment.toUpperCase() : "NEUTRAL";
  const themes = Array.isArray(parsed.themes) ? parsed.themes.slice(0, maxThemes) : [];

  const reviewerCount = isAnonymous ? textItems.length : textItems.length;

  return { strengths, improvements, sentiment, themes, reviewerCount };
}

