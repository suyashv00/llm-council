// Mapping of model names to their logo paths and display names
export const MODEL_LOGOS = {
  'gemini-2.5-flash-lite': {
    logo: '/models/gemini.png',
    displayName: 'Gemini',
    provider: 'Google'
  },
  'mistral-large-2512': {
    logo: '/models/mistral.png',
    displayName: 'Mistral',
    provider: 'Mistral AI'
  },
  'qwen/qwen3-32b': {
    logo: '/models/qwen.png',
    displayName: 'Qwen',
    provider: 'Alibaba'
  },
  'openai/gpt-oss-120b': {
    logo: '/models/openai.png',
    displayName: 'GPT-OSS',
    provider: 'OpenAI'
  }
};

export function getModelInfo(modelName) {
  return MODEL_LOGOS[modelName] || {
    logo: '/models/header.jpg',
    displayName: modelName.split('/')[1] || modelName,
    provider: 'Unknown'
  };
}
