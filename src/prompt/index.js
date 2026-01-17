export default async function generatePrompt(userPrompt) {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content:
                "You are a Prompt Engineering Assistant. Rewrite the user's input into a clear, detailed, high-quality AI prompt. Do not ask questions. Do not explain. Output only the improved prompt."
            },
            {
              role: "user",
              content: userPrompt
            }
          ],
          temperature: 0.3,
          max_tokens: 300
        })
      }
    );
  
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText);
    }
  
    const data = await response.json();
  
    return data.choices?.[0]?.message?.content ?? "Failed to generate prompt";
  }
  