export type ToolCategory =
  | "chatbot"
  | "image-gen"
  | "coding"
  | "agent"
  | "search"
  | "video"
  | "audio"
  | "productivity";

export interface AITool {
  id: string;
  name: string;
  maker: string;
  category: ToolCategory;
  description: string;
  latestUpdate: string;
  url: string;
}

export const aiTools: AITool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    maker: "OpenAI",
    category: "chatbot",
    description: "Conversational AI assistant powered by GPT-4o, with memory, image understanding, voice mode, and web browsing.",
    latestUpdate: "GPT-4o mini added to free tier; Projects feature lets users organise conversations; Advanced Voice Mode with emotional tone recognition rolled out broadly.",
    url: "https://chatgpt.com",
  },
  {
    id: "claude",
    name: "Claude",
    maker: "Anthropic",
    category: "chatbot",
    description: "Safety-focused AI assistant with a 200K-token context window, strong coding and analysis capabilities, and extended thinking mode.",
    latestUpdate: "Claude 3.5 Sonnet and Haiku released with improved reasoning; Claude.ai Projects for persistent memory; computer-use tool use enabling GUI automation.",
    url: "https://claude.ai",
  },
  {
    id: "gemini",
    name: "Gemini",
    maker: "Google DeepMind",
    category: "chatbot",
    description: "Google's multimodal AI handling text, images, audio, and video, deeply integrated with Google Workspace and Search.",
    latestUpdate: "Gemini 1.5 Pro reached 1M-token context; Gemini 2.0 Flash introduced with native image generation and real-time audio; Gemini Advanced in Workspace.",
    url: "https://gemini.google.com",
  },
  {
    id: "midjourney",
    name: "Midjourney",
    maker: "Midjourney Inc.",
    category: "image-gen",
    description: "Leading AI image generator known for artistic, high-quality image synthesis via Discord and a web interface.",
    latestUpdate: "Midjourney v6.1 improved photorealism and text rendering in images; web interface launched out of beta; new 'Personalization' feature learns individual style preferences.",
    url: "https://midjourney.com",
  },
  {
    id: "dalle",
    name: "DALL-E 3",
    maker: "OpenAI",
    category: "image-gen",
    description: "OpenAI's image generation model integrated into ChatGPT and the API, with precise prompt adherence and editing capabilities.",
    latestUpdate: "DALL-E 3 integrated with ChatGPT's canvas; improved inpainting and outpainting; style consistency across multi-image generations improved.",
    url: "https://openai.com/dall-e-3",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    maker: "Perplexity AI",
    category: "search",
    description: "AI-powered answer engine that performs real-time web search and synthesises sourced answers with citations.",
    latestUpdate: "Perplexity Pro with Claude and GPT-4o model switching; Spaces feature for collaborative research; API released for developers; introduced Perplexity Pages for shareable research reports.",
    url: "https://perplexity.ai",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    maker: "GitHub / Microsoft",
    category: "coding",
    description: "AI pair programmer offering inline code completion, chat, PR summaries, and code review across major IDEs.",
    latestUpdate: "Copilot Workspace launched for multi-file agentic code changes; Copilot Chat moved to GPT-4o; support for Claude 3.5 Sonnet and Gemini 1.5 Pro as model options.",
    url: "https://github.com/features/copilot",
  },
  {
    id: "cursor",
    name: "Cursor",
    maker: "Anysphere",
    category: "coding",
    description: "AI-first code editor (VS Code fork) with deep context awareness, multi-file edits, and natural language code generation.",
    latestUpdate: "Cursor 0.40 added Background Agents (autonomous coding tasks); improved codebase indexing; added support for Claude 3.5 Sonnet as default model.",
    url: "https://cursor.sh",
  },
  {
    id: "sora",
    name: "Sora",
    maker: "OpenAI",
    category: "video",
    description: "Text-to-video AI model capable of generating high-quality, realistic videos up to a minute long.",
    latestUpdate: "Sora launched publicly for ChatGPT Plus/Pro subscribers; Storyboard feature for scripted scene control; Director Mode for camera control.",
    url: "https://sora.com",
  },
  {
    id: "runway",
    name: "Runway Gen-3",
    maker: "Runway",
    category: "video",
    description: "Professional AI video generation and editing platform used by filmmakers, supporting text-to-video and image-to-video.",
    latestUpdate: "Gen-3 Alpha Turbo launched with 4× faster generation; Act One feature drives character expressions from actor video; Multi Motion Brush for granular video control.",
    url: "https://runwayml.com",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    maker: "ElevenLabs",
    category: "audio",
    description: "AI voice synthesis platform offering hyper-realistic voice cloning, text-to-speech, and dubbing in 29 languages.",
    latestUpdate: "ElevenLabs v2 multilingual model improved expressiveness; Dubbing Studio for film/video localisation; Conversational AI SDK for real-time voice agents.",
    url: "https://elevenlabs.io",
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    maker: "Google",
    category: "productivity",
    description: "AI research assistant that ingests your documents and lets you query, summarise, and synthesise them with citations.",
    latestUpdate: "Audio Overviews feature generates podcast-style discussions of your documents; expanded to 50 sources per notebook; Google Drive and YouTube source support added.",
    url: "https://notebooklm.google.com",
  },
];
