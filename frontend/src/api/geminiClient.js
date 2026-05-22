const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

export async function callGemini(prompt) {
  const apiKey = import.meta.env.VITE_GEMINI_KEY

  if (!apiKey) {
    throw new Error('VITE_GEMINI_KEY is not set in your frontend .env file')
  }

  const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 600,
      },
    }),
  })

  const data = await response.json()

  if (!response.ok || data.error) {
    throw new Error(data.error?.message || 'Gemini API request failed')
  }

  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? ''
}
