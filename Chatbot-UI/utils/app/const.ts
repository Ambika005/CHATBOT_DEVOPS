export const DEFAULT_SYSTEM_PROMPT =
  process.env.DEFAULT_SYSTEM_PROMPT ||
  "You are a helpful assistant powered by Groq-hosted models. Follow the user's instructions carefully. Respond using markdown.";

const normalizeGroqHost = (host: string) => {
  let normalizedHost = host.trim().replace(/\/+$/, '');

  if (normalizedHost.endsWith('/v1')) {
    normalizedHost = normalizedHost.slice(0, -3);
  }

  if (!normalizedHost.endsWith('/openai')) {
    normalizedHost = `${normalizedHost}/openai`;
  }

  return normalizedHost;
};

export const GROQ_API_HOST = normalizeGroqHost(
  process.env.GROQ_API_HOST || 'https://api.groq.com',
);
