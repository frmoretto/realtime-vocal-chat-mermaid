export const defaultConfig = {
  model: 'gpt-4o-mini-realtime-preview-2024-12-17',
  voice: 'alloy',
  temperature: 0.7,
  max_tokens: 200,
  instructions: 'You are a friendly assistant.',
};

export const apiConfig = {
  baseUrl: 'https://api.openai.com/v1',
  endpoints: {
    realtime: '/realtime',
  },
};