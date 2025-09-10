import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const formData = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a fitness & nutrition expert." },
        {
          role: "user",
          content: `User details: ${JSON.stringify(formData)}. Generate a personalized plan.`,
        },
      ],
    });

    res.status(200).json({
      recommendations: completion.choices[0].message.content,
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Failed to generate recommendations" });
  }
}
