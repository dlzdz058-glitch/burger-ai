export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.OPENROUTER_API_KEY;
  if (!key) {
    return res.status(500).json({ error: 'API key is not configured.' });
  }

  const { messages = [], model = 'nex_default' } = req.body || {};
  const models = {
    nex_default: process.env.NEX_DEFAULT_MODEL || 'openrouter/auto',
    nex_fox: process.env.NEX_FOX_MODEL || 'openrouter/auto',
    nex_pro: process.env.NEX_PRO_MODEL || 'openrouter/auto',
    nex_mega: process.env.NEX_MEGA_MODEL || 'openrouter/auto',
    nex_ultra: process.env.NEX_ULTRA_MODEL || 'openrouter/auto',
    nex_pod: process.env.NEX_POD_MODEL || 'openrouter/auto',
    nex_xcz: process.env.NEX_XCZ_MODEL || 'openrouter/auto'
  };

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'X-Title': 'Nex'
    },
    body: JSON.stringify({
    model: models[model] || models.nex_default,
      messages: messages.slice(-30),
      max_tokens: 1200
    })
  });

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
