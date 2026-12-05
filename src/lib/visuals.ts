// Icon choices that are the same in every language live here, not in the i18n files.
export const OFFER_ICONS: Record<string, string[]> = {
  'custom-software-development': ['compass', 'layers', 'rocket', 'grid', 'route', 'plug'],
  'web-application-development': ['chart', 'phone', 'globe', 'cart', 'database', 'gauge'],
  'mobile-app-development': ['layers', 'mobileUi', 'palette', 'database', 'rocket', 'refresh'],
  'ai-ml-development': ['chat', 'search', 'file', 'chart', 'scan', 'settings'],
  'cloud-devops': ['cloud', 'route', 'refresh', 'layers', 'code', 'activity'],
  'ui-ux-design': ['users', 'grid', 'pen', 'palette', 'layers', 'eye'],
  'enterprise-software': ['building', 'users', 'briefcase', 'route', 'chart', 'plug'],
  'qa-testing': ['compass', 'code', 'bug', 'gauge', 'lock', 'eye'],
  'software-modernization': ['search', 'code', 'cloud', 'database', 'settings', 'gauge'],
  'generative-ai-development': ['spark', 'wand', 'chat', 'search', 'flask', 'lock'],
  'ai-agents-automation': ['compass', 'bot', 'file', 'plug', 'shield', 'activity'],
};
export const OUTCOME_ICONS = ['tickCircle', 'tickCircle', 'tickCircle', 'tickCircle'];

// AI Solutions page
export const AI_SOLUTION_ICONS = ['spark', 'bot', 'chat', 'search', 'file', 'scan', 'chart', 'mic', 'compass'];
export const AI_USECASE_ICONS = ['chat', 'target', 'coins', 'users', 'health', 'factory'];
export const AI_PROCESS_ICONS = ['target', 'database', 'flask', 'plug', 'activity'];
export const AI_PRINCIPLE_ICONS = ['lock', 'users', 'gauge', 'coins'];
export const AI_HOME_ICONS = ['spark', 'bot', 'search', 'scan'];
// Model / platform names shown as chips on the AI page (proper nouns, not translated).
export const AI_PLATFORMS = ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Azure OpenAI', 'Amazon Bedrock', 'Meta Llama', 'Mistral', 'Hugging Face', 'LangChain', 'LlamaIndex', 'pgvector', 'Pinecone', 'Whisper', 'OpenCV', 'PyTorch', 'scikit-learn'];

export const TECH_GROUP_ICONS: Record<string, string> = {
  frontend: 'monitor', backend: 'code', mobile: 'phone', cloud: 'cloud', data: 'brain', db: 'database', qa: 'bug', cms: 'cart',
};
export const HIRE_ROLE_ICONS = ['monitor', 'code', 'phone', 'brain', 'cloud', 'bug', 'pen', 'users'];
export const CONTACT_BRIEF_ICONS = ['users', 'target', 'file', 'clock', 'lock'];

// Vector "product shot" shown on each service page (see components/Mockup.astro).
export const SERVICE_MOCKUP: Record<string, 'dashboard' | 'phone' | 'chat' | 'agent' | 'pipeline' | 'design' | 'tests' | 'modernize' | 'erp'> = {
  'custom-software-development': 'erp',
  'web-application-development': 'dashboard',
  'mobile-app-development': 'phone',
  'ai-ml-development': 'chat',
  'cloud-devops': 'pipeline',
  'ui-ux-design': 'design',
  'enterprise-software': 'dashboard',
  'qa-testing': 'tests',
  'software-modernization': 'modernize',
  'generative-ai-development': 'chat',
  'ai-agents-automation': 'agent',
};
