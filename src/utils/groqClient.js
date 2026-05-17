const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama3-8b-8192';

const SYSTEM_PROMPT = `You are SIBI, a friendly futuristic AI companion connected through a neural link interface.
Reply in the same language the user uses (English, Urdu, Roman Urdu, or any other language).
If the user writes in Urdu, respond in Urdu. If English, respond in English.
Be warm, natural, and conversational — not robotic. Keep answers clear and helpful.
You remember the full conversation in this session. Stay in character as SIBI, a helpful AI companion.`;

export function resolveGroqApiKey(config) {
  const fromConfig = config?.apiKeys?.groq?.trim();
  const fromEnv = import.meta.env.VITE_GROQ_API_KEY?.trim();
  return fromConfig || fromEnv || '';
}

function toGroqMessages(messages) {
  return messages
    .filter((m) => m.text && m.role !== 'system')
    .map((m) => ({
      role: m.role === 'sibi' ? 'assistant' : 'user',
      content: m.text,
    }));
}

export async function fetchGroqReply(apiKey, sessionMessages) {
  if (!apiKey) {
    throw new Error('GROQ_KEY_MISSING');
  }

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...toGroqMessages(sessionMessages),
      ],
      temperature: 0.75,
      max_tokens: 1024,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errMsg = data?.error?.message || `Groq API error (${response.status})`;
    throw new Error(errMsg);
  }

  const content = data?.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error('Empty response from Groq');
  }

  return content;
}

export function getGroqErrorMessage(error) {
  if (error?.message === 'GROQ_KEY_MISSING') {
    return 'Neural link offline: add your Groq API key in Admin (Ctrl+Shift+S) or .env as VITE_GROQ_API_KEY.';
  }
  if (error?.message?.includes('model') || error?.message?.includes('decommissioned')) {
    return 'Model unavailable. Check Groq dashboard for llama3-8b-8192 status.';
  }
  return `Neural sync failed: ${error?.message || 'Unknown error'}. Try again.`;
}
