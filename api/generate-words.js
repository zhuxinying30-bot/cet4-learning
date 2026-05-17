// Vercel serverless function — API key stays server-side
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { count = 50, category = "high" } = req.body || {};

  if (!Number.isInteger(count) || count < 1 || count > 200) {
    return res.status(400).json({ error: "count must be between 1 and 200" });
  }
  if (!["high", "core"].includes(category)) {
    return res.status(400).json({ error: "category must be 'high' or 'core'" });
  }

  try {
    const categoryDesc =
      category === "high"
        ? "高频词汇 — CET-4 考试中出现频率最高的词汇，学生必须掌握"
        : "核心词汇 — CET-4 考试中较难但重要的学术和抽象词汇";

    const systemPrompt =
      "You are a CET-4 English vocabulary expert. Generate high-quality vocabulary entries for Chinese college students preparing for CET-4. Each word must include accurate phonetic transcription (IPA), Chinese meaning, a natural English example sentence, and Chinese translation of the example. Output ONLY valid JSON — no markdown, no explanation.";

    const userPrompt = `Generate ${count} CET-4 level vocabulary words for the "${category}" category.

${categoryDesc}

Return a JSON array of objects with this exact structure:
[
  {
    "word": "abandon",
    "phonetic": "/əˈbændən/",
    "meaning": "v. 放弃；抛弃",
    "example": "They had to abandon the plan due to bad weather.",
    "exampleCn": "由于天气恶劣，他们不得不放弃计划。",
    "category": "${category}"
  }
]

Requirements:
- All words must be real CET-4 level words
- No duplicates among the ${count} words
- Phonetic must use standard IPA notation
- Meaning should be concise, in Chinese, with part-of-speech abbreviation (n./v./adj./adv./prep./conj.)
- Example sentences should be natural, modern English, 8-20 words
- exampleCn should be an accurate Chinese translation of the example
- Avoid words that overlap with these common CET-4 words: abandon, ability, access, achieve, acquire, adapt, afford, announce, approach, benefit, challenge, communicate, concentrate, confident, contribute, convince, decline, demonstrate, determine, essential, establish, evidence, expand, financial, global, identify, impact, individual, investment, opportunity, participate, reliable, significant, strategy, tradition, temporary, volunteer, widespread, abstract, abundant, accompany, accomplish, accurate, acknowledge, adequate, anticipate, appreciate, appropriate, circumstance, comprehensive, consequence, controversial, distinguish, elaborate, enthusiasm, fundamental, inevitable, phenomenon, perspective, negotiate, domestic, interpret, inherit, justify, maintain, overcome, potential, pursue, sufficient, ultimate, vulnerable, attain, constitute, diminish, eliminate, flourish

Output ONLY the JSON array — no surrounding text, no markdown code fences.`;

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.VITE_DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        max_tokens: 8192,
        temperature: 0.7,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`DeepSeek API error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || "";

    // Parse to validate JSON
    let words;
    try {
      words = JSON.parse(text);
    } catch {
      // Sometimes the model might wrap in ```json fences
      const cleaned = text.replace(/```(?:json)?\s*|```\s*/g, "").trim();
      words = JSON.parse(cleaned);
    }

    if (!Array.isArray(words)) {
      throw new Error("DeepSeek response was not a JSON array");
    }

    // Trim to requested count and ensure category
    words = words.slice(0, count).map((w) => ({ ...w, category }));

    return res.status(200).json({
      words,
      inputTokens: data.usage?.prompt_tokens,
      outputTokens: data.usage?.completion_tokens,
    });
  } catch (err) {
    console.error("generate-words error:", err);
    return res.status(500).json({ error: err.message || "Failed to generate words" });
  }
}
