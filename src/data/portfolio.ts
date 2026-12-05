// Edit everything shown on the portfolio here. Leave a URL as "" to hide or disable its button.
export const profile = {
  name: "Pramila Yamgar",
  headline: "AI & Backend Developer",
  roles: ["Agentic AI Developer", "Python Developer", "Backend Developer", "Generative AI Enthusiast"],
  description:
    "I build intelligent AI agents, scalable backend systems and automation workflows using Python, FastAPI, LangChain, LangGraph and modern AI technologies. I enjoy solving real-world problems by combining artificial intelligence with reliable software engineering.",
  email: "pramilayamgar2705@gmail.com",
  github: "https://github.com/Pramila003",
  linkedin: "https://www.linkedin.com/in/pramila-yamgar/",
  location: "Pune, Maharashtra, India",
  resume: "/Pramila_Yamgar_Resume.pdf",
};

export const contact = {
  title: "Let's Connect",
  description: "I'm open to opportunities in AI, Generative AI, Agentic AI and Backend Development. Whether you have a job opportunity, an interesting project or simply want to discuss technology, feel free to reach out.",
  availability: "Open to professional opportunities",
};

export const about = [
  "I am a Computer Science and Engineering graduate (2026) from Zeal College of Engineering and Research, Pune, with hands-on experience in Artificial Intelligence, backend development and intelligent automation.",
  "My professional experience includes developing AI-powered IT service management workflows using Python, FastAPI, LangChain, LangGraph, MongoDB and Model Context Protocol (MCP). I have worked with deterministic and agentic workflows, semantic search, tool integration and human-in-the-loop systems to build more reliable AI applications.",
  "I am passionate about Generative AI, multi-agent systems and backend engineering. I enjoy transforming complex problems into practical solutions through clean code, thoughtful system design and continuous learning.",
];

export const skills: { title: string; file: string; items: string[] }[] = [
  { title: "Programming Languages", file: "languages", items: ["Python", "Java", "SQL"] },
  {
    title: "AI, Generative AI & Agentic AI",
    file: "agentic_ai",
    items: ["LangChain", "LangGraph", "OpenAI API", "LLMs", "MCP", "Agentic AI", "Multi-Agent Systems", "RAG", "Prompt Engineering", "Embeddings", "Semantic Search", "Human-in-the-Loop", "Agent Memory", "Tool Calling"],
  },
  {
    title: "Backend Development",
    file: "backend",
    items: ["FastAPI", "Django", "Pydantic", "REST APIs", "API Integration", "Authentication", "Webhooks"],
  },
  { title: "Databases & Vector Databases", file: "databases", items: ["MongoDB", "Qdrant", "MySQL", "SQLite", "Firebase Firestore"] },
  { title: "Machine Learning & NLP", file: "ml_nlp", items: ["Scikit-learn", "NumPy", "Pandas", "OpenCV", "NLTK", "OCR", "Tesseract", "HOG", "SVM", "Text Similarity", "Image Processing", "YOLO"] },
  { title: "Frontend & Application Development", file: "frontend", items: ["HTML5", "CSS3"] },
  { title: "Developer Tools & Observability", file: "developer_tools", items: ["Git", "GitHub", "VS Code", "Postman", "Swagger UI", "LangSmith", "Jupyter Notebook", "uv"] },
  { title: "Data Analytics", file: "data_analytics", items: ["Microsoft Excel", "Power BI"] },
];

export const experience = {
  current: {
    role: "AI Development Intern",
    company: "Meltx Software Solutions Private Limited",
    dates: "27 July 2026 – Present",
    location: "Pune, Maharashtra, India",
    employmentType: "Internship",
    status: "Current",
    project: "ITSM Desk Agent",
    points: [
      "Developing intelligent AI agents for IT service management operations.",
      "Designing deterministic, suggestive and agentic workflows.",
      "Integrating MongoDB MCP and external backend APIs.",
      "Implementing semantic search using Qdrant and OpenAI embeddings.",
      "Developing human-in-the-loop confirmation and workflow interruption mechanisms.",
      "Working on conversation persistence, multilingual interaction and reliable tool execution.",
      "Designing structured service creation workflows with fallback mechanisms.",
    ],
  },
  training: {
    title: "Software Development Training Program",
    org: "Zensar ESD Program",
    project: "SkillBoosters",
    dates: "January 2025 – February 2025",
    location: "Pune, Maharashtra, India",
    type: "Training Program",
    points: [
      "Participated in an employability skill development program focused on software development.",
      "Contributed to the development of an online learning and course publishing platform called SkillBoosters.",
      "Collaborated with team members on application development.",
      "Applied programming and software engineering fundamentals to practical projects.",
    ],
  },
};

export const education = {
  degree: "Bachelor of Engineering — Computer Science and Engineering",
  school: "Zeal College of Engineering and Research, Pune",
  graduation: 2026,
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  filter: "Professional" | "Personal" | "Academic" | "Machine Learning";
  status?: string;
  description: string;
  features?: string[];
  planned?: string[];
  tech: string[];
  github?: string; // "" = link not added yet
  caseStudy?: boolean;
};

export const projects: Project[] = [
  {
    slug: "itsm-desk-agent",
    title: "ITSM Desk Agent",
    category: "Professional Experience",
    filter: "Professional",
    description:
      "An intelligent AI-powered IT service management assistant that combines deterministic workflows, semantic recommendations and agentic tool execution to streamline ITSM operations.",
    features: ["Deterministic service creation workflows", "Agentic tool execution", "Semantic ticket recommendations", "Human-in-the-loop confirmation", "Workflow interruption and fallback handling", "Multilingual interaction"],
    tech: ["Python", "FastAPI", "LangChain", "LangGraph", "MongoDB", "MCP", "Qdrant", "OpenAI"],
    caseStudy: true,
  },
  {
    slug: "linkpilot-ai",
    title: "LinkPilot AI",
    category: "Personal Project",
    filter: "Personal",
    status: "In Progress",
    description:
      "An AI-powered LinkedIn automation assistant designed to generate, evaluate, preview and schedule professional LinkedIn content through intelligent workflows.",
    features: ["AI-powered post generation", "Post evaluation", "Missing-information collection", "Human approval", "LinkedIn integration"],
    planned: ["Post scheduling"],
    tech: ["Python", "FastAPI", "LangGraph", "MCP", "LinkedIn API"],
    github: "",
  },
  {
    slug: "travelmate-ai",
    title: "TravelMate AI",
    category: "Personal Project",
    filter: "Personal",
    description:
      "A multi-agent travel planning application that uses specialized AI agents to assist users with personalized travel planning and itinerary generation.",
    tech: ["Python", "Agentic AI", "LLMs", "Multi-Agent Systems"],
    github: "",
  },
  {
    slug: "smart-exam-evaluator",
    title: "Smart Exam Evaluator",
    category: "Academic Project",
    filter: "Academic",
    description:
      "An automated exam evaluation platform that uses OCR and natural language processing to extract answers and evaluate student submissions using keyword matching and text similarity.",
    features: ["Teacher and student roles", "Question paper and answer sheet uploads", "OCR-based text extraction", "Automated answer evaluation", "Teacher review and score adjustment"],
    tech: ["Python", "Django", "SQLite", "Tesseract OCR", "OpenCV", "NLP"],
    github: "",
  },
  {
    slug: "handwritten-ocr",
    title: "Handwritten OCR Using HOG + SVM",
    category: "Machine Learning Project",
    filter: "Machine Learning",
    description:
      "A classical machine learning system for handwritten character recognition using image preprocessing, character segmentation, HOG feature extraction and Support Vector Machines.",
    tech: ["Python", "OpenCV", "Scikit-learn", "HOG", "SVM", "EMNIST"],
    github: "",
  },
  {
    slug: "rakshanet",
    title: "RakshaNet — Women's Safety Application",
    category: "Academic Project",
    filter: "Academic",
    description:
      "A Java-based desktop application designed to improve women's safety through emergency assistance, location tracking and personal safety features.",
    features: ["Emergency SOS", "Location tracking", "Fake call", "Emergency contacts", "Safety resources", "Firebase authentication"],
    tech: ["Java", "JavaFX", "Firebase", "Firestore", "Twilio"],
    github: "",
  },
];
