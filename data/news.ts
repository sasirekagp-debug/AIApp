export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  date: string;
  tag: string;
  region: "india" | "global";
}

// ─────────────────────────────────────────────────────────────────────────────
// TO WIRE IN A REAL NEWS API (e.g. NewsAPI, GNews, RSS):
//
// 1. Create a server-side data-fetching function in lib/news.ts:
//      export async function fetchAINews(region: 'india' | 'global'): Promise<NewsItem[]> {
//        const res = await fetch(
//          `https://newsapi.org/v2/everything?q=artificial+intelligence&language=en&pageSize=20`,
//          { headers: { 'X-Api-Key': process.env.NEWS_API_KEY! } }
//        );
//        const data = await res.json();
//        return data.articles.map(mapArticleToNewsItem);
//      }
//
// 2. In app/news/page.tsx, replace the static import with an async call:
//      const articles = await fetchAINews(region);
//
// 3. Add NEWS_API_KEY to your .env.local and deployment environment variables.
// ─────────────────────────────────────────────────────────────────────────────

export const newsItems: NewsItem[] = [
  // ── INDIA ──────────────────────────────────────────────────────────────────
  {
    id: "in-1",
    headline: "India Launches IndiaAI Mission with ₹10,372 Crore Budget",
    summary: "The Indian government approved the IndiaAI Mission, a ₹10,372 crore initiative to build domestic AI compute infrastructure, datasets, and talent. The programme includes setting up 10,000+ GPU capacity and funding AI startups.",
    source: "The Hindu",
    date: "2024-03-07",
    tag: "Policy",
    region: "india",
  },
  {
    id: "in-2",
    headline: "Sarvam AI Raises $41M to Build India-First Foundational AI Models",
    summary: "Bengaluru-based Sarvam AI secured $41 million in Series A funding to develop large language models optimised for Indian languages. The startup aims to build sovereign AI infrastructure for Bharat.",
    source: "Economic Times",
    date: "2024-07-22",
    tag: "Startup",
    region: "india",
  },
  {
    id: "in-3",
    headline: "ISRO Uses AI for Chandrayaan-3 Terrain Analysis",
    summary: "ISRO revealed that machine learning algorithms were used to analyse lunar surface imagery from Chandrayaan-3, helping identify safe landing zones and classify geological features near the south pole.",
    source: "Times of India",
    date: "2024-01-15",
    tag: "Space & Science",
    region: "india",
  },
  {
    id: "in-4",
    headline: "Reliance Jio Announces JioAI Platform for Enterprise and Consumer Use",
    summary: "Reliance Jio launched JioAI, an integrated AI platform offering generative AI capabilities, voice assistants in Indian languages, and enterprise APIs, positioning itself as India's AI cloud provider.",
    source: "Mint",
    date: "2024-08-29",
    tag: "Industry",
    region: "india",
  },
  {
    id: "in-5",
    headline: "IIT Madras Launches Free AI Course in 10 Indian Languages",
    summary: "IIT Madras announced a free online AI and machine learning course available in Hindi, Tamil, Telugu, Kannada, Bengali, and five other Indian languages, targeting 1 million learners.",
    source: "NDTV",
    date: "2024-05-10",
    tag: "Education",
    region: "india",
  },
  {
    id: "in-6",
    headline: "India's Digital Health Mission Integrates AI for Diagnostics",
    summary: "The National Health Authority began piloting AI-powered diagnostic tools across 500 primary health centres, using computer vision for tuberculosis and diabetic retinopathy screening.",
    source: "Indian Express",
    date: "2024-10-03",
    tag: "Health",
    region: "india",
  },

  // ── GLOBAL ─────────────────────────────────────────────────────────────────
  {
    id: "gl-1",
    headline: "OpenAI Releases o3, Claims Human-Level Performance on ARC-AGI Benchmark",
    summary: "OpenAI's o3 model scored 87.5% on ARC-AGI, a benchmark previously considered hard for AI. Researchers debated whether this constitutes a meaningful step toward general intelligence or benchmark overfitting.",
    source: "MIT Technology Review",
    date: "2024-12-20",
    tag: "Research",
    region: "global",
  },
  {
    id: "gl-2",
    headline: "EU AI Act Enters into Force — Key Provisions Timeline",
    summary: "The European Union's AI Act officially entered into force, introducing a risk-based regulatory framework. Prohibited AI systems must be phased out within 6 months; high-risk system requirements apply from 2026.",
    source: "Reuters",
    date: "2024-08-01",
    tag: "Regulation",
    region: "global",
  },
  {
    id: "gl-3",
    headline: "DeepSeek R1 Shocks AI Industry with GPT-4-Level Performance at Fraction of Cost",
    summary: "Chinese AI lab DeepSeek released R1, an open-source reasoning model matching OpenAI o1 on benchmarks while being 20–50× cheaper to run. The release triggered a major selloff in AI infrastructure stocks.",
    source: "Financial Times",
    date: "2025-01-20",
    tag: "Models",
    region: "global",
  },
  {
    id: "gl-4",
    headline: "Google Integrates Gemini Across All Workspace Products",
    summary: "Google completed the full integration of Gemini into Gmail, Docs, Sheets, and Meet, adding features like email drafting, meeting summaries, spreadsheet formulas from natural language, and real-time translation.",
    source: "The Verge",
    date: "2024-09-18",
    tag: "Product",
    region: "global",
  },
  {
    id: "gl-5",
    headline: "Microsoft Invests $3.3 Billion in Wisconsin AI Data Center",
    summary: "Microsoft announced a $3.3 billion investment to build AI data centre infrastructure in Wisconsin, citing growing demand for Azure AI services and committing to 2,300 permanent tech jobs.",
    source: "Bloomberg",
    date: "2024-05-08",
    tag: "Infrastructure",
    region: "global",
  },
  {
    id: "gl-6",
    headline: "Anthropic Publishes Model Specification — A Constitution for Claude",
    summary: "Anthropic publicly released its 'Model Spec', a detailed document describing Claude's values, behaviours, and decision-making framework. It defines how the model should balance helpfulness, honesty, and safety.",
    source: "Wired",
    date: "2024-05-09",
    tag: "Safety",
    region: "global",
  },
];
