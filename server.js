require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json({ limit: '30kb' }));
app.use(express.static(__dirname));

app.post('/api/claude', async (req, res) => {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        error: 'Claude API is not configured yet. Ask a parent/guardian or project administrator to configure the server key.'
      });
    }

    const { question, context = '', history = '' } = req.body || {};
    if (typeof question !== 'string' || !question.trim()) {
      return res.status(400).json({ error: 'Please enter a question first.' });
    }

    const prompt = [
      'You are a friendly, concise SAT tutor inside a student study planner. Explain ideas step by step in plain language, encourage learning, and give one short practice question when useful. Do not invent student scores or progress. Keep answers age-appropriate and concise.',
      'STUDENT STUDY DATA:\n' + String(context).slice(0, 7000),
      'RECENT CONVERSATION:\n' + String(history).slice(0, 5000),
      'STUDENT QUESTION:\n' + question.trim().slice(0, 3000)
    ].join('\n\n');

    const apiResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-5',
        max_tokens: 900,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await apiResponse.json();
    if (!apiResponse.ok) {
      console.error('Anthropic API error:', data);
      return res.status(apiResponse.status).json({
        error: 'Claude API request failed. Check the server configuration and API account.'
      });
    }

    const answer = (data.content || [])
      .filter(block => block.type === 'text')
      .map(block => block.text)
      .join('\n');
    return res.json({ answer });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'The server could not contact Claude. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`SAT Command Center is running at http://localhost:${PORT}`);
});
