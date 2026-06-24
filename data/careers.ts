export interface CareerRole {
  id: string;
  title: string;
  summary: string;
  skills: string[];
  responsibilities: string[];
  careerPath: string;
  salaryRange: string;
}

export const careerRoles: CareerRole[] = [
  {
    id: "ml-engineer",
    title: "AI / ML Engineer",
    summary: "Designs, builds, and deploys machine learning models and the infrastructure to serve them at scale.",
    skills: ["Python", "PyTorch / TensorFlow", "MLOps (MLflow, Kubeflow)", "Data pipelines", "Cloud (AWS/GCP/Azure)", "Statistics & linear algebra"],
    responsibilities: [
      "Train, evaluate, and fine-tune ML models",
      "Build and maintain feature pipelines",
      "Deploy models to production APIs",
      "Monitor model performance and drift",
      "Collaborate with data engineers and product teams",
    ],
    careerPath: "Junior ML Engineer → ML Engineer → Senior ML Engineer → Staff / Principal ML Engineer → Head of ML",
    salaryRange: "₹8–30 LPA (India) · $130K–$300K+ (US)",
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    summary: "Extracts insights from data using statistical analysis, machine learning, and visualisation to drive business decisions.",
    skills: ["Python / R", "SQL", "Pandas / NumPy / Scikit-learn", "Statistics & probability", "Data visualisation (Tableau, Power BI)", "Experimentation (A/B testing)"],
    responsibilities: [
      "Analyse large datasets for patterns and trends",
      "Build predictive models for business problems",
      "Design and interpret A/B experiments",
      "Present findings to stakeholders",
      "Collaborate with engineering to productionise models",
    ],
    careerPath: "Analyst → Junior Data Scientist → Data Scientist → Senior Data Scientist → Data Science Manager / Director",
    salaryRange: "₹6–25 LPA (India) · $100K–$200K (US)",
  },
  {
    id: "mlops-engineer",
    title: "MLOps Engineer",
    summary: "Bridges ML and DevOps — building the platforms, pipelines, and tooling that allow models to move from experimentation to production reliably.",
    skills: ["Docker / Kubernetes", "CI/CD pipelines", "MLflow / Weights & Biases", "Cloud ML platforms", "Python", "Monitoring (Prometheus, Grafana)"],
    responsibilities: [
      "Design model training and serving infrastructure",
      "Automate model retraining and deployment pipelines",
      "Monitor model quality and system health",
      "Manage experiment tracking and model registry",
      "Implement feature stores and data versioning",
    ],
    careerPath: "DevOps / Backend Engineer → MLOps Engineer → Senior MLOps Engineer → ML Platform Lead",
    salaryRange: "₹10–35 LPA (India) · $140K–$250K (US)",
  },
  {
    id: "ai-research-scientist",
    title: "AI Research Scientist",
    summary: "Advances the state of the art in AI through novel algorithm design, empirical study, and publication — typically at labs or academia.",
    skills: ["Deep learning theory", "PyTorch / JAX", "Mathematics (calculus, linear algebra, probability)", "Research paper writing", "Large-scale experiment design"],
    responsibilities: [
      "Formulate and test research hypotheses",
      "Design novel model architectures or training techniques",
      "Write and publish papers at top venues (NeurIPS, ICML, ICLR)",
      "Mentor research engineers",
      "Engage with academic community",
    ],
    careerPath: "PhD / Research Intern → Research Scientist → Senior Research Scientist → Principal Researcher / Research Director",
    salaryRange: "₹20–80 LPA (India, top labs) · $200K–$500K+ (US top labs)",
  },
  {
    id: "prompt-engineer",
    title: "Prompt Engineer",
    summary: "Crafts and optimises the instructions given to AI models to reliably produce desired outputs for products and workflows.",
    skills: ["LLM APIs (OpenAI, Anthropic, Google)", "Prompting techniques (CoT, few-shot, RAG)", "Python scripting", "Evaluation & testing", "Domain expertise"],
    responsibilities: [
      "Design and iterate on system prompts for AI products",
      "Evaluate model outputs and identify failure modes",
      "Build prompt evaluation frameworks",
      "Document prompting best practices",
      "Collaborate with product and engineering teams",
    ],
    careerPath: "AI/Technical Writer or Engineer → Prompt Engineer → Senior Prompt Engineer → AI Product Specialist",
    salaryRange: "₹5–20 LPA (India) · $80K–$175K (US)",
  },
  {
    id: "nlp-engineer",
    title: "NLP Engineer",
    summary: "Specialises in building systems that process, understand, and generate human language — from text classification to LLM fine-tuning.",
    skills: ["Hugging Face Transformers", "Python", "Fine-tuning (LoRA, PEFT)", "Information extraction", "Text preprocessing", "Evaluation metrics (BLEU, ROUGE, BERTScore)"],
    responsibilities: [
      "Fine-tune language models for specific tasks",
      "Build text classification, NER, and summarisation pipelines",
      "Develop RAG and document intelligence systems",
      "Benchmark model quality",
      "Integrate NLP capabilities into product APIs",
    ],
    careerPath: "Software Engineer → NLP Engineer → Senior NLP Engineer → NLP Lead / Applied AI Researcher",
    salaryRange: "₹8–30 LPA (India) · $130K–$250K (US)",
  },
  {
    id: "cv-engineer",
    title: "Computer Vision Engineer",
    summary: "Builds systems that extract information from images and video — detection, segmentation, OCR, 3D reconstruction, and generative vision.",
    skills: ["OpenCV / PIL", "PyTorch (torchvision)", "Object detection (YOLO, DETR)", "Segmentation", "Diffusion models", "Edge deployment (ONNX, TensorRT)"],
    responsibilities: [
      "Train and deploy image classification, detection, and segmentation models",
      "Build video analytics pipelines",
      "Optimise vision models for edge devices",
      "Integrate with camera hardware and robotics",
      "Evaluate model accuracy and bias",
    ],
    careerPath: "Software Engineer → CV Engineer → Senior CV Engineer → Computer Vision Lead",
    salaryRange: "₹8–28 LPA (India) · $130K–$240K (US)",
  },
  {
    id: "fde",
    title: "Forward Deployed Engineer (FDE)",
    summary: "An AI company engineer embedded with a customer to deploy, customise, and maintain AI solutions — part solutions architect, part software engineer, part customer success.",
    skills: ["Software engineering breadth", "LLM integration & APIs", "Communication & consulting", "Rapid prototyping", "Customer relationship management"],
    responsibilities: [
      "Understand customer workflows and translate to AI solutions",
      "Build custom integrations and proof-of-concepts on-site",
      "Debug and iterate on deployed AI products",
      "Feed customer insights back to the product team",
      "Train customer engineering teams",
    ],
    careerPath: "Software Engineer → FDE → Senior FDE → Solutions Architect / AI Partnerships Lead",
    salaryRange: "₹12–40 LPA (India) · $150K–$280K (US)",
  },
  {
    id: "ai-pm",
    title: "AI Product Manager",
    summary: "Leads the product strategy and execution for AI-powered features and products, bridging business goals and AI capabilities.",
    skills: ["Product management fundamentals", "AI/ML literacy", "Data analysis", "User research", "Roadmapping", "Cross-functional communication"],
    responsibilities: [
      "Define product vision and roadmap for AI features",
      "Translate user needs into model requirements",
      "Manage tradeoffs between model quality, cost, and latency",
      "Drive evaluation and A/B testing of AI features",
      "Work with legal, safety, and ethics stakeholders",
    ],
    careerPath: "PM → AI PM → Senior AI PM → Director of AI Product",
    salaryRange: "₹15–50 LPA (India) · $150K–$350K (US)",
  },
  {
    id: "ai-safety",
    title: "AI Ethics / Safety Researcher",
    summary: "Studies and mitigates the risks, biases, and societal impacts of AI systems — ensuring AI is safe, fair, and aligned with human values.",
    skills: ["ML evaluation & red-teaming", "Fairness metrics", "Policy & ethics (philosophy)", "Research methodology", "Python", "Technical writing"],
    responsibilities: [
      "Evaluate models for bias, toxicity, and harmful outputs",
      "Design red-teaming exercises and adversarial tests",
      "Develop safety benchmarks and evaluation frameworks",
      "Contribute to policy and governance documents",
      "Publish research on AI risk and mitigation",
    ],
    careerPath: "ML/Policy Researcher → AI Safety Researcher → Senior Safety Researcher → Head of Trust & Safety / AI Policy",
    salaryRange: "₹12–35 LPA (India) · $130K–$300K (US)",
  },
];
