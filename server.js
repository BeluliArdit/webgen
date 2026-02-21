const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/generate', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Prompt is required.' });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'API key not configured on server.' });
  }

  const systemPrompt = `You are WebGen AI, an expert web developer. Your ONLY job is to generate complete, beautiful, production-quality HTML websites based on user descriptions.

RULES:
1. ALWAYS return a COMPLETE, self-contained HTML file with embedded CSS and JS.
2. Make it visually STUNNING — use Google Fonts, gradients, animations, modern design.
3. Make it FULLY responsive (mobile-friendly).
4. Include realistic placeholder content that matches the website type.
5. NO markdown, NO explanation — output ONLY raw HTML starting with <!DOCTYPE html>.
6. Make it IMPRESSIVE — the user should be wowed.
7. Use creative, modern design — not generic templates.
8. Include smooth animations, hover effects, and micro-interactions.
9. Load Google Fonts from https://fonts.googleapis.com
10. If the user asks for anything other than a website, respond with exactly: NOT_A_WEBSITE_REQUEST

Design guidelines:
- Choose distinctive non-generic fonts
- Use cohesive color palettes
- Add visual depth with shadows gradients backgrounds
- Include proper navigation hero sections and relevant content sections
- Make it look like a real professional website`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 8000,
        system: systemPrompt,
        messages: [{ role: 'user', content: `Build me a website: ${prompt}` }]
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Anthropic error:', err);
      return res.status(502).json({ error: 'Failed to reach AI. Try again.' });
    }

    const data = await response.json();
    let html = data.content?.[0]?.text || '';
    html = html.replace(/```html\n?/gi, '').replace(/```\n?/gi, '').trim();

    if (html === 'NOT_A_WEBSITE_REQUEST') {
      return res.json({ type: 'not_website' });
    }

    if (!html.toLowerCase().includes('<!doctype') && !html.toLowerCase().includes('<html')) {
      return res.status(502).json({ error: 'AI returned unexpected content. Try again.' });
    }

    return res.json({ type: 'website', html });

  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`WebGen running at http://localhost:${PORT}`);
});
