export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
};

export type ProjectItem = {
  name: string;
  tagline: string;
  descriptionBullets: string[];
  tech: string[];
  githubUrl?: string;
  demoUrl?: string;
};

export const LINKS = {
  email: "as20428@nyu.edu",
  linkedin: "https://www.linkedin.com/in/asmita2911/",
  github: "https://github.com/Asmi2911",
  blog: "https://stacked-asmita-blog.vercel.app/",
  resumeUrl: "/Asmita_Sonavane_Resume.pdf"
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Intel Corporation",
    role: "AI Student Ambassador",
    location: "Brooklyn, NY",
    period: "Feb 2025 – Present",
    bullets: [
      "Deliver hands-on workshops on GenAI, OpenVINO, and model optimization to 150+ developers and student engineers.",
      "Lead experiments with ONNX + OpenVINO for GPT/BERT-class models, achieving ~30% faster CPU inference vs. PyTorch baselines.",
      "Guide teams on quantization, deployment, and benchmarking of LLM and vision models on commodity hardware."
    ]
  },
  {
    company: "MoviExim",
    role: "Full-Stack Product Engineer",
    location: "Mumbai, India",
    period: "Jun 2025 – Aug 2025",
    bullets: [
      "Digitized an offline export business into a global B2B sourcing platform for agricultural products and engineering goods.",
      "Optimized Core Web Vitals with Lighthouse scores reaching 95+ Performance and 98+ SEO, improving lead quality and engagement.",
      "Implemented responsive product catalogues, interactive storytelling, and inquiry workflows tailored to international buyers."
    ]
  },
  {
    company: "Cnergee Technologies Pvt. Ltd.",
    role: "Full-Stack Developer Intern",
    location: "Mumbai, India",
    period: "Aug 2023 – Feb 2024",
    bullets: [
      "Developed SD-WAN orchestration and monitoring modules for network devices, improving outage diagnosis time by ~30%.",
      "Implemented REST APIs, MySQL schemas, and RBAC for network analytics dashboards and customer portals.",
      "Built real-time telemetry views and alerts powered by streaming data, enhancing visibility for ops teams."
    ]
  },
  {
    company: "Software Development Group, RAIT",
    role: "Software Development Intern",
    location: "Mumbai, India",
    period: "Jan 2021 – Mar 2021",
    bullets: [
      "Built a faculty expertise management system centralizing profiles for multiple departments.",
      "Improved adoption and workflow efficiency by integrating with existing college administration systems.",
      "Collaborated with faculty stakeholders to prioritize usability and search features."
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    name: "CiteMind",
    tagline: "Citation-Grounded Retrieval AI",
    descriptionBullets: [
      "RAG system over 3GB+ research and finance data with hallucination scoring and cosine-similarity evaluation.",
      "Boosted grounded answer accuracy by ~22% while preserving latency and user-friendly citations.",
      "Weaviate + LangChain + FastAPI backend with a Next.js front-end and Dockerized deployment."
    ],
    tech: ["Python", "LangChain", "Weaviate", "FastAPI", "Next.js", "Docker"],
    githubUrl: "https://github.com/Asmi2911/citemind_ollama_rag",
    demoUrl: "https://huggingface.co/spaces/asmii29/CiteMind"
  },
  {
    name: "VeloxLLM",
    tagline: "Hardware-Efficient LLM Inference Optimizer",
    descriptionBullets: [
      "Benchmarks LLMs on CPU using OpenVINO + ONNX with INT8 quantization and graph fusion.",
      "Achieved up to ~48% faster inference and ~45% lower cost per token on selected GPT/BERT models.",
      "Provides reproducible workloads and dashboards for tokens/sec and p50 latency across hardware configs."
    ],
    tech: ["Python", "OpenVINO", "ONNX", "PyTorch", "Benchmarking"]
  },
  {
    name: "FinSight AI",
    tagline: "Finance-Aware RAG on SEC Filings",
    descriptionBullets: [
      "RAG pipeline over 10K+ SEC filings with sentiment-aware retrieval and reranking using FinBERT.",
      "Improved analytic query precision by ~31% vs. naive embedding-only baselines.",
      "Provides Streamlit + FastAPI dashboard with source-linked answers and filters for tickers and filing types."
    ],
    tech: ["Python", "NLP", "FinBERT", "Vector DB", "Streamlit", "FastAPI"]
  },
  {
    name: "CoreServe",
    tagline: "Low-Latency Model Serving Gateway",
    descriptionBullets: [
      "Kubernetes-native gateway for ONNX/OpenVINO models using gRPC, Redis caching, and autoscaling.",
      "Reduced p50 inference latency by 35–45% and increased tokens/sec by 30–40% under load.",
      "Implemented blue/green deployments, p95 < 150 ms, and OpenTelemetry-based SLO monitoring."
    ],
    tech: ["Go", "Kubernetes", "gRPC", "Redis", "OpenTelemetry"]
  },
  {
    name: "Resumio",
    tagline: "Resumable File Transfer Service",
    descriptionBullets: [
      "Chunked, resumable file uploads to S3-compatible storage with SHA-256 integrity checks.",
      "Reliably recovers 10–20 GB transfers after network interruptions with 0% corruption.",
      "Achieved ~800 Mbps LAN throughput and p95 ACK latency under 40 ms with client SDK back-pressure."
    ],
    tech: ["Go", "S3", "gRPC", "PostgreSQL", "Redis"]
  },
  {
    name: "ShortLink",
    tagline: "Production URL Shortener & Analytics",
    descriptionBullets: [
      "URL shortener with Redis caching, token-bucket rate limiting, and per-tenant throttling.",
      "Sustained 3,000 RPS with 99.9% SLO; p95 latency < 25 ms (cache hit) and < 140 ms (miss).",
      "Kafka → ClickHouse pipeline for near real-time analytics and Grafana dashboards (<5 s delay)."
    ],
    tech: ["Go", "Redis", "Kafka", "ClickHouse", "Grafana"]
  },
  {
    name: "Fake News Detection (Stance Classification)",
    tagline: "NLP Pipeline on FNC-1",
    descriptionBullets: [
      "Trains stance classification models (agree/disagree/discuss/unrelated) on the FNC-1 dataset.",
      "Explores classical ML and deep learning baselines with extensive evaluation scripts.",
      "Implements preprocessing, feature extraction, and error analysis in Jupyter notebooks."
    ],
    tech: ["Python", "NLP", "Scikit-learn", "XGBoost", "Jupyter"],
    githubUrl: "https://github.com/Asmi2911/fake-news-detection-nlp-stance"
  },
  {
    name: "Big-Data Sentiment Analysis",
    tagline: "Code-Mixed Hindi–English Tweets",
    descriptionBullets: [
      "Big-data pipeline for sentiment analysis on code-mixed Hinglish Twitter data.",
      "Uses scalable preprocessing, feature engineering, and model training in notebooks.",
      "Evaluates multiple classifiers and visualizes sentiment distributions."
    ],
    tech: ["Python", "NLP", "Pandas", "Scikit-learn"],
    githubUrl: "https://github.com/Asmi2911/Big-Data-Powered-Sentiment-Analysis-for-Code-Mixed-Hindi-English-Tweets"
  },
  {
    name: "Raspberry Pi Security Camera",
    tagline: "Motion Detection & Alerting",
    descriptionBullets: [
      "Raspberry Pi-based motion detection camera with basic alerting and storage.",
      "Implements image capture and movement detection with Python scripts.",
      "Useful as an edge-computing prototype for low-cost home security."
    ],
    tech: ["Python", "Raspberry Pi", "OpenCV"],
    githubUrl: "https://github.com/Asmi2911/RaspberryPi_Security-Camera_Motion-Detection"
  }
];

export const WRITING_HIGHLIGHTS = [
  {
    title: "Beyond Scale: The Next Era of Efficient AI",
    description:
      "Why the next frontier of AI is about efficiency—faster, smaller, and more sustainable models instead of just bigger ones.",
    url: "https://stacked-asmita-blog.vercel.app/"
  },
  {
    title: "RAG That Actually Works: Hybrid Search, Chunking, and Real-World Retrieval",
    description:
      "Practical lessons from building robust RAG systems that don’t silently fail in production.",
    url: "https://stacked-asmita-blog.vercel.app/"
  },
  {
    title: "Hardening ML in CI: Reproducibility, Provenance, and Trust by Design",
    description:
      "How to treat ML pipelines like production systems with strong guarantees on provenance and reproducibility.",
    url: "https://stacked-asmita-blog.vercel.app/"
  }
];

export const EDUCATION = [
  {
    school: "New York University – Tandon School of Engineering",
    degree: "M.S., Computer Engineering",
    location: "Brooklyn, NY",
    period: "2024 – 2026 (Expected May 2026)",
    details: [
      "GPA ~3.56/4.0",
      "Coursework: Machine Learning, Advanced Computer Vision, Big Data, AI/ML for Networks, Data Science for Business, Computer Systems Architecture, Realtime Embedded Systems, Digital Signal Processing."
    ]
  },
  {
    school: "Ramrao Adik Institute of Technology, University of Mumbai",
    degree: "B.E., Computer Engineering",
    location: "Navi Mumbai, India",
    period: "2019 – 2023",
    details: [
      "CGPA ~9.28/10.0",
      "Completed with strong emphasis on computer science fundamentals and software engineering."
    ]
  }
];

export const SKILL_GROUPS = [
  {
    label: "Programming & Data",
    items: [
      "Python",
      "Java",
      "SQL",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Data Structures & Algorithms"
    ]
  },
  {
    label: "AI/ML & LLMs",
    items: [
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "HuggingFace",
      "LangChain",
      "RAG",
      "Prompt Engineering",
      "OpenVINO",
      "ONNX"
    ]
  },
  {
    label: "Backend & Systems",
    items: [
      "FastAPI",
      "Node.js",
      "Express",
      "Spring Boot",
      "gRPC",
      "REST APIs",
      "Microservices",
      "Docker",
      "Kubernetes"
    ]
  },
  {
    label: "Frontend & UX",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Streamlit"
    ]
  },
  {
    label: "Data & Infra",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Kafka",
      "S3",
      "ClickHouse",
      "Elasticsearch"
    ]
  },
  {
    label: "Cloud, DevOps & Observability",
    items: [
      "AWS",
      "GCP",
      "Vertex AI",
      "Git",
      "Linux",
      "CI/CD",
      "Prometheus",
      "Grafana",
      "OpenTelemetry"
    ]
  }
];
