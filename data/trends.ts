export type Momentum = "emerging" | "growing" | "mainstream";

export interface Trend {
  id: string;
  name: string;
  description: string;
  whyItMatters: string;
  momentum: Momentum;
  year: number;
}

export const trends: Trend[] = [
  {
    id: "agentic-ai",
    name: "Agentic AI",
    description: "AI systems that autonomously plan multi-step tasks, call tools, browse the web, write and run code, and iterate toward a goal with minimal human checkpoints.",
    whyItMatters: "Moves AI from answering questions to doing work. Agents can replace entire workflows: research, analysis, software development, customer service escalation. Every major lab is racing to deploy capable agents.",
    momentum: "mainstream",
    year: 2024,
  },
  {
    id: "small-language-models",
    name: "Small Language Models (SLMs)",
    description: "Compact models (1–13B parameters) optimised for quality through better training data and architectures, capable of running on laptops and phones without cloud dependencies.",
    whyItMatters: "Democratises AI access, enables offline and private AI, reduces inference costs by 10–100×. Phi-3 Mini, Gemma 2, and Llama 3.2 show that size isn't everything — data quality matters more.",
    momentum: "growing",
    year: 2024,
  },
  {
    id: "multimodal-ai",
    name: "Multimodal AI",
    description: "Models that natively understand and generate across text, images, audio, video, and structured data in a unified architecture.",
    whyItMatters: "Real-world intelligence is multimodal. GPT-4o, Gemini 1.5, and Claude 3 can see images, hear audio, and read documents simultaneously — unlocking use cases from medical imaging to video search.",
    momentum: "mainstream",
    year: 2024,
  },
  {
    id: "ai-regulation",
    name: "AI Regulation & Governance",
    description: "Governments worldwide enacting AI-specific laws: the EU AI Act, US Executive Order on AI, China's generative AI rules, and emerging frameworks in India and the UK.",
    whyItMatters: "Shapes which AI applications are legal, who bears liability for AI failures, and what transparency is required. Companies face compliance costs; researchers face constraints on certain use cases.",
    momentum: "growing",
    year: 2024,
  },
  {
    id: "on-device-ai",
    name: "On-Device / Edge AI",
    description: "Running AI inference locally on smartphones, laptops, and IoT devices rather than in the cloud, using NPUs and quantised models.",
    whyItMatters: "Solves privacy, latency, and connectivity constraints. Apple Intelligence, Qualcomm Snapdragon X NPU, and Samsung's Galaxy AI run models on-device. Critical for healthcare, finance, and emerging markets.",
    momentum: "growing",
    year: 2024,
  },
  {
    id: "synthetic-data",
    name: "Synthetic Data Generation",
    description: "Using AI to generate high-quality training data at scale — text, images, code, sensor data — replacing or augmenting expensive human-labelled datasets.",
    whyItMatters: "Web-scale human data is being exhausted and faces copyright challenges. Synthetic data from teacher models (distillation) is driving the next generation of smaller, capable models. Phi-3 and Gemma were trained substantially on synthetic data.",
    momentum: "growing",
    year: 2024,
  },
  {
    id: "reasoning-models",
    name: "Reasoning & Test-Time Compute Scaling",
    description: "Models that spend additional compute at inference time to 'think' through problems step-by-step, dramatically improving accuracy on complex math, code, and logic.",
    whyItMatters: "OpenAI o1/o3 and DeepSeek R1 showed that scaling compute at test time can outperform simply scaling parameters. This reopens the path to capability gains without ever-larger training runs.",
    momentum: "mainstream",
    year: 2024,
  },
  {
    id: "ai-robotics",
    name: "AI in Robotics & Embodied AI",
    description: "Large multimodal models providing the 'brain' for physical robots — enabling generalisation from language instructions to physical manipulation without task-specific programming.",
    whyItMatters: "Figure 01, Boston Dynamics Atlas, and Google DeepMind RT-2 are combining vision-language models with robot bodies. A generalist robot model could transform manufacturing, logistics, and elder care.",
    momentum: "emerging",
    year: 2025,
  },
  {
    id: "open-source-ai",
    name: "Open-Source AI Models",
    description: "Fully open models (weights + training details) like Llama 3.1 405B, Mistral, Falcon, and DeepSeek R1 that match closed models and democratise access.",
    whyItMatters: "Shifts power dynamics in AI — any developer can fine-tune, self-host, and study open models. DeepSeek R1 matching o1 at open weights shattered assumptions about proprietary model moats.",
    momentum: "mainstream",
    year: 2024,
  },
  {
    id: "ai-code-generation",
    name: "Autonomous Code Generation",
    description: "AI systems that write, test, debug, and deploy code across entire repositories with minimal human intervention, beyond autocomplete to full PR generation.",
    whyItMatters: "GitHub Copilot Workspace, Cursor Agents, Devin, and Claude Code are changing software development velocity. Industry surveys show 30–50% of new code at some companies is AI-generated.",
    momentum: "mainstream",
    year: 2024,
  },
];
