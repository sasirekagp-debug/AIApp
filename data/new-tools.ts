export interface NewTool {
  id: string;
  name: string;
  maker: string;
  whatItDoes: string;
  whyNotable: string;
  tags: string[];
  url: string;
  launchedYear: number;
}

export const newTools: NewTool[] = [
  {
    id: "bolt",
    name: "Bolt.new",
    maker: "StackBlitz",
    whatItDoes: "Generates full-stack web applications from natural language prompts, running entirely in the browser with live preview.",
    whyNotable: "Combines code generation with an in-browser runtime (WebContainers), so there's no setup — you get a running app in seconds. Reached 1M users faster than most AI tools.",
    tags: ["coding", "agent", "web"],
    url: "https://bolt.new",
    launchedYear: 2024,
  },
  {
    id: "devin",
    name: "Devin",
    maker: "Cognition AI",
    whatItDoes: "An autonomous AI software engineer that can plan, write code, run tests, browse the web, and fix bugs independently over long horizons.",
    whyNotable: "First AI to autonomously complete real freelance engineering tasks on Upwork. Sparked industry debate about AI replacing developers.",
    tags: ["agent", "coding", "autonomous"],
    url: "https://cognition.ai",
    launchedYear: 2024,
  },
  {
    id: "ideogram",
    name: "Ideogram 2.0",
    maker: "Ideogram",
    whatItDoes: "AI image generator with exceptional text rendering accuracy inside images — generating legible, styled typography in generated art.",
    whyNotable: "Solves one of the hardest problems in image generation (accurate text). 2.0 added photorealism and outperforms DALL-E 3 on text accuracy benchmarks.",
    tags: ["image-gen", "design"],
    url: "https://ideogram.ai",
    launchedYear: 2024,
  },
  {
    id: "pika",
    name: "Pika 1.5",
    maker: "Pika Labs",
    whatItDoes: "Text and image to video generation focused on short creative clips, with style controls and scene editing.",
    whyNotable: "Added 'Pikaffects' — physics-based transformations (inflate, melt, explode) — that no competitor matches. Lightweight enough for creators without HPC access.",
    tags: ["video", "creative"],
    url: "https://pika.art",
    launchedYear: 2024,
  },
  {
    id: "mistral-le-chat",
    name: "Le Chat",
    maker: "Mistral AI",
    whatItDoes: "Fast, multilingual chat assistant from Mistral with a free tier and strong performance on European languages.",
    whyNotable: "Reached 1M users in 24 hours at launch. Mistral Large 2 competes with GPT-4 at lower cost. European alternative with strong data sovereignty story.",
    tags: ["chatbot", "multilingual"],
    url: "https://chat.mistral.ai",
    launchedYear: 2024,
  },
  {
    id: "udio",
    name: "Udio",
    maker: "Udio",
    whatItDoes: "Generates full songs from text prompts — lyrics, vocals, instruments, mixing — in a wide range of genres.",
    whyNotable: "Alongside Suno, it represents a step-change in AI music quality. Songs are indistinguishable from human-produced tracks in casual listening tests.",
    tags: ["audio", "music", "creative"],
    url: "https://udio.com",
    launchedYear: 2024,
  },
  {
    id: "lovable",
    name: "Lovable",
    maker: "Lovable",
    whatItDoes: "Turns natural language descriptions into production-ready React web apps, with Supabase backend integration.",
    whyNotable: "Focused specifically on SaaS/product MVPs — connects design intent to full-stack code including auth and database schema. Fast growth in the no-code builder space.",
    tags: ["coding", "no-code", "web"],
    url: "https://lovable.dev",
    launchedYear: 2024,
  },
  {
    id: "kling",
    name: "Kling AI",
    maker: "Kuaishou",
    whatItDoes: "Chinese-developed text-to-video and image-to-video model with impressive physical realism and camera control.",
    whyNotable: "Produces 2-minute videos at 1080p — longer than most competitors. Camera movement controls are particularly strong. Opened access globally, challenging Sora.",
    tags: ["video", "image-to-video"],
    url: "https://kling.kuaishou.com",
    launchedYear: 2024,
  },
  {
    id: "hedra",
    name: "Hedra",
    maker: "Hedra",
    whatItDoes: "Generates talking avatar videos: upload or generate a portrait, add audio/voice, and get a lip-synced video.",
    whyNotable: "Character-1 model sets a new quality bar for AI talking avatars. Used extensively in short-form content creation and digital presenter use cases.",
    tags: ["video", "avatar", "creative"],
    url: "https://hedra.com",
    launchedYear: 2024,
  },
  {
    id: "claude-code",
    name: "Claude Code",
    maker: "Anthropic",
    whatItDoes: "Agentic coding CLI that reads your codebase, edits files, runs tests, and executes shell commands autonomously from the terminal.",
    whyNotable: "Deep filesystem and shell integration makes it more capable for real codebases than chatbot-based coding assistants. Open-source and extensible via MCP.",
    tags: ["coding", "agent", "cli"],
    url: "https://claude.ai/code",
    launchedYear: 2025,
  },
];
