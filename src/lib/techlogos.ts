// Monochrome technology logos from simple-icons (CC0). Names without a logo render as text only.
import {
  siReact, siNextdotjs, siAstro, siVuedotjs, siAngular, siTypescript, siTailwindcss, siSvelte, siNodedotjs, siNestjs,
  siPython, siDjango, siFastapi, siDotnet, siSpringboot, siLaravel, siGo, siFlutter, siSwift, siKotlin, siExpo, siFirebase,
  siGooglecloud, siDocker, siKubernetes, siTerraform, siGithubactions, siCloudflare, siClaude, siLangchain, siPytorch,
  siScikitlearn, siPandas, siApacheairflow, siPostgresql, siMysql, siMongodb, siRedis, siElasticsearch, siCypress,
  siSelenium, siAppium, siJest, siPostman, siK6, siStrapi, siSanity, siWordpress, siShopify, siWoocommerce, siStripe,
  siRazorpay, siGooglegemini, siMeta, siMistralai, siHuggingface, siOpencv, siPhp,
} from 'simple-icons';

const L: Record<string, { path: string }> = {
  React: siReact, 'React Native': siReact, 'Next.js': siNextdotjs, Astro: siAstro, 'Vue.js': siVuedotjs, Angular: siAngular,
  TypeScript: siTypescript, 'Tailwind CSS': siTailwindcss, Svelte: siSvelte, 'Node.js': siNodedotjs, NestJS: siNestjs,
  Python: siPython, Django: siDjango, FastAPI: siFastapi, '.NET': siDotnet, 'Java / Spring Boot': siSpringboot,
  'PHP / Laravel': siLaravel, Go: siGo, Flutter: siFlutter, Swift: siSwift, Kotlin: siKotlin, Expo: siExpo, Firebase: siFirebase,
  'Google Cloud': siGooglecloud, Docker: siDocker, Kubernetes: siKubernetes, Terraform: siTerraform,
  'GitHub Actions': siGithubactions, Cloudflare: siCloudflare, 'Claude API': siClaude, 'Anthropic Claude': siClaude,
  LangChain: siLangchain, PyTorch: siPytorch, 'scikit-learn': siScikitlearn, Pandas: siPandas, 'Apache Airflow': siApacheairflow,
  PostgreSQL: siPostgresql, pgvector: siPostgresql, MySQL: siMysql, MongoDB: siMongodb, Redis: siRedis,
  Elasticsearch: siElasticsearch, Cypress: siCypress, Selenium: siSelenium, Appium: siAppium, Jest: siJest, Postman: siPostman,
  k6: siK6, Strapi: siStrapi, Sanity: siSanity, WordPress: siWordpress, Shopify: siShopify, WooCommerce: siWoocommerce,
  Stripe: siStripe, Razorpay: siRazorpay, 'Google Gemini': siGooglegemini, 'Meta Llama': siMeta, Mistral: siMistralai,
  'Hugging Face': siHuggingface, OpenCV: siOpencv, PHP: siPhp,
};
export const logoPath = (name: string) => L[name]?.path;
