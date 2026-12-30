export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.OPENROUTER_API_KEY;

  if (!key) {
    return res.status(500).json({
      error: 'API key is not configured.'
    });
  }

  const { messages = [], model = 'burger' } = req.body || {};

  const models = {
    burger: process.env.BURGER_MODEL || 'openrouter/auto',
    gemini: process.env.GEMINI_MODEL || 'google/gemini-2.5-pro',
    deepseek: process.env.DEEPSEEK_MODEL || 'deepseek/deepseek-chat'
  };

  const response = await fetch(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'X-Title': 'BURGER AI'
      },
      body: JSON.stringify({
        model: models[model] || models.burger,
        messages: messages.slice(-30),
        max_tokens: 1200
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    return res.status(response.status).json({
      error: data?.error?.message || 'OpenRouter request failed'
    });
  }

  return res.status(200).json({
    reply: data.choices?.[0]?.message?.content || 'Пустой ответ модели.'
  });
}
