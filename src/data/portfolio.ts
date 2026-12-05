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
  cgpa: 8.5,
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
  subtitle?: string;
  role?: string;
  featuredTech?: string[];
  sourceNote?: string;
};

export const projects: Project[] = [
  {
    slug: "itsm-desk-agent",
    title: "ITSM Desk Agent",
    subtitle: "AI-Powered IT Service Management Assistant",
    category: "Professional Internship Project",
    filter: "Professional",
    status: "Ongoing",
    role: "AI Development Intern",
    description:
      "An intelligent conversational assistant that simplifies enterprise IT service management through natural language interactions, combining deterministic workflows, semantic retrieval and agentic AI for reliable and context-aware operations.",
    features: [
      "Hybrid deterministic, suggestive and agentic AI architecture.",
      "Structured service creation with agentic fallback.",
      "Semantic search and intelligent ticket recommendations.",
      "Human-in-the-loop confirmation and validation.",
      "Stateful workflows with pause-and-resume support.",
      "Multilingual conversational interactions.",
    ],
    tech: ["Python", "FastAPI", "LangChain", "LangGraph", "MongoDB", "MCP", "Qdrant", "OpenAI"],
    featuredTech: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI", "MongoDB", "Qdrant", "MCP"],
    sourceNote: "Proprietary source code · Professional internship project",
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

export const caseStudySections = [
  { id: "project-overview", number: "01", title: "Project Overview" },
  { id: "problem-statement", number: "02", title: "Problem Statement" },
  { id: "project-objectives", number: "03", title: "Project Objectives" },
  { id: "technology-stack", number: "04", title: "Technology Stack" },
  { id: "core-features", number: "05", title: "Core Features" },
  { id: "workflow-execution", number: "06", title: "Workflow Execution" },
  { id: "technical-challenges", number: "07", title: "Technical Challenges and Solutions" },
  { id: "system-architecture", number: "08", title: "System Architecture" },
  { id: "engineering-decisions", number: "09", title: "Engineering Design Decisions" },
  { id: "key-outcomes", number: "10", title: "Key Outcomes" },
  { id: "key-learnings", number: "11", title: "Key Learnings" },
  { id: "confidentiality-notice", number: "12", title: "Confidentiality Notice" },
] as const;

export const itsmCaseStudy = {
  domain: "Agentic AI · Generative AI · Backend Development",
  overview: [
    "ITSM Desk Agent is an AI-powered conversational assistant designed to simplify enterprise IT Service Management operations through natural language interactions.",
    "The assistant enables users to retrieve information, interact with incidents, problems and changes, and perform service creation operations without manually navigating multiple application sections.",
    "The system combines deterministic, suggestive and agentic AI approaches to deliver structured, intelligent and context-aware interactions.",
  ],
  problem: [
    "Traditional ITSM platforms require users to navigate multiple interfaces, search through records and manually complete forms to perform service management operations.",
    "While LLM-powered assistants can simplify these interactions, relying entirely on autonomous AI decision-making can introduce challenges such as inconsistent responses, missing information, incorrect question sequences and deviations from established business processes.",
    "The objective was to build an intelligent assistant that balances AI flexibility with structured workflow execution, reliability and user control.",
  ],
  objectives: [
    "Simplify ITSM operations through natural language interactions.",
    "Automate multi-step service management workflows.",
    "Enable semantic information retrieval and relevant suggestions.",
    "Maintain consistency between manual and AI-driven service creation.",
    "Implement human-in-the-loop approval for critical operations.",
    "Support multilingual and context-aware conversations.",
    "Handle workflow interruptions through alternative execution mechanisms.",
  ],
  technologies: [
    { title: "Programming Language", items: ["Python"] },
    { title: "Backend Development", items: ["FastAPI", "REST APIs"] },
    { title: "AI & Agentic Frameworks", items: ["LangChain", "LangGraph", "OpenAI"] },
    { title: "Database & Vector Search", items: ["MongoDB", "Qdrant", "OpenAI Embeddings"] },
    { title: "Tool Integration", items: ["Model Context Protocol (MCP)"] },
    { title: "Application Integration", items: ["Node.js", "React"] },
    { title: "Version Control", items: ["Git", "GitHub"] },
  ],
  features: [
    { title: "Deterministic Engine", description: "Handles predefined queries using keyword-based matching and embedding-based intent identification, enabling controlled and predictable responses." },
    { title: "Suggestive Engine", description: "Utilizes semantic search and vector embeddings to retrieve relevant historical tickets and provide contextually relevant suggestions." },
    { title: "Agentic Engine", description: "Uses LLM-powered decision-making, tool calling and LangGraph orchestration to execute multi-step ITSM operations and handle dynamic user requests." },
    { title: "Structured Service Creation", description: "Implements predefined workflows aligned with existing manual service creation processes, ensuring that required information is collected and validated in the appropriate sequence." },
    { title: "Fallback Mechanism", description: "Provides an alternative agentic tool-based execution path when the predefined workflow encounters an interruption or execution failure." },
    { title: "Human-in-the-Loop", description: "Introduces human confirmation before critical operations, allowing users to review service information before approving execution." },
    { title: "Conversational State Management", description: "Maintains relevant information across multiple interactions, supporting context-aware conversations, missing-information collection and workflow pause-and-resume mechanisms." },
    { title: "Multilingual Support", description: "Supports conversations in multiple languages while maintaining standardized English service information for backend operations." },
  ],
  workflow: {
    primary: [
      "Follow the predefined workflow.",
      "Collect and validate mandatory fields.",
      "Request missing information when necessary.",
    ],
    fallback: [
      "Activate the alternative agentic tool-based fallback.",
      "Use custom tools orchestrated through LangGraph.",
      "Collect or reuse relevant available information.",
    ],
    caption: "High-level representation of the structured service creation workflow with an alternative agentic execution path.",
  },
  challenges: [
    {
      title: "Unpredictable LLM-Driven Workflows",
      problem: "During AI-driven service creation, the LLM occasionally deviated from the established manual business process by asking questions in an incorrect sequence, skipping required fields or requesting unnecessary information.",
      solution: [
        "Designed a deterministic workflow that follows predefined service creation steps aligned with the existing manual business process.",
        "The workflow controls the sequence of information collection, validates required inputs, maintains conversational state and requests human confirmation before executing service creation.",
        "This approach reduces dependency on autonomous LLM decisions for structured business operations.",
      ],
    },
    {
      title: "Workflow Interruptions and Execution Failures",
      problem: "Predefined workflows may encounter interruptions, unexpected user interactions or execution failures that prevent the normal workflow from continuing.",
      solution: [
        "Implemented a fallback mechanism using an alternative agentic tool-based execution path.",
        "When the deterministic workflow cannot continue, the fallback mechanism provides an alternative approach to service creation while maintaining the required validation and confirmation rules.",
        "This hybrid approach combines the reliability of deterministic workflows with the flexibility of agentic execution.",
      ],
    },
    {
      title: "Incomplete Information",
      problem: "Users may provide incomplete information when requesting service creation, resulting in missing mandatory fields.",
      solution: ["Implemented a multi-turn information collection mechanism that identifies missing required fields, requests additional information and validates inputs before proceeding."],
    },
    {
      title: "Safe Execution of AI Actions",
      problem: "AI-generated actions can modify enterprise application data and therefore require appropriate validation and user control.",
      solution: ["Integrated human-in-the-loop confirmation, enabling users to review and approve service information before the backend operation is executed."],
    },
    {
      title: "Multilingual Data Consistency",
      problem: "Users may interact with the assistant in different languages, while backend service records require standardized information.",
      solution: ["Separated conversational language handling from backend data formatting, enabling multilingual interactions while maintaining consistent English service records."],
    },
    {
      title: "Timezone Management",
      problem: "Database timestamps stored in UTC need to be displayed correctly according to the application's timezone requirements.",
      solution: ["Worked on timezone conversion and consistent timestamp representation to ensure accurate date and time information across application responses."],
    },
  ],
  architecture: {
    description: [
      "The system follows a hybrid AI architecture that combines deterministic processing, semantic retrieval and agentic tool execution.",
      "The conversational interface communicates with a FastAPI-based AI service, which processes user requests and selects an appropriate execution approach.",
      "LangGraph manages agentic workflows, custom tool execution and conversational state, while MongoDB, Qdrant and existing backend APIs support information retrieval and service management operations.",
      "For structured service creation, the system follows a predefined workflow with an alternative agentic execution mechanism for interruptions and failures.",
    ],
    presentation: { name: "React Frontend", subtitle: "Conversational Interface" },
    service: { name: "FastAPI", subtitle: "AI Backend Service" },
    routing: { name: "Request Routing", subtitle: "Intent & Execution Selection" },
    execution: [
      { name: "Deterministic Engine", subtitle: "Predefined operations" },
      { name: "Suggestive Engine", subtitle: "Semantic retrieval" },
      { name: "Agentic Engine", subtitle: "LangGraph" },
    ],
    tools: [
      { name: "Custom Tools", subtitle: "LangGraph Tool Execution" },
      { name: "Backend APIs", subtitle: "Node.js" },
      { name: "Qdrant", subtitle: "Vector Search" },
    ],
    data: { name: "MongoDB", subtitle: "ITSM Records" },
    caption: "High-level hybrid AI architecture combining deterministic processing, semantic retrieval and custom tool execution orchestrated through LangGraph.",
  },
  decisions: [
    { title: "Why Deterministic Workflows?", description: "Predefined workflows provide predictable execution and maintain consistency with established business processes, reducing unnecessary LLM-driven decisions." },
    { title: "Why Agentic Fallback?", description: "Agentic execution provides flexibility when a predefined workflow cannot continue, allowing the system to use an alternative tool-based approach." },
    { title: "Why Human-in-the-Loop?", description: "Human confirmation provides greater control over critical operations and helps prevent unintended changes to application data." },
    { title: "Why Structured Validation?", description: "Structured validation ensures that required information is collected and checked before backend operations are performed." },
    { title: "Why Semantic Search?", description: "Vector-based retrieval enables the assistant to identify contextually relevant information beyond exact keyword matching." },
    { title: "Why Stateful Workflows?", description: "Conversational state helps preserve relevant information across interactions and supports multi-step service management operations." },
  ],
  outcomes: [
    "Enabled natural language interaction with ITSM operations.",
    "Improved consistency between manual and AI-driven service creation.",
    "Reduced dependency on unpredictable LLM decisions in structured workflows.",
    "Introduced alternative execution paths for workflow interruptions.",
    "Enabled semantic information retrieval and relevant suggestions.",
    "Improved user control through validation and human confirmation.",
    "Supported multilingual and context-aware interactions.",
  ],
  learnings: [
    "This project strengthened my practical understanding of agentic AI architecture, deterministic workflow orchestration, fallback strategies, tool calling, semantic search, conversational state management and human-in-the-loop systems.",
    "It also provided hands-on experience in integrating AI agents with existing enterprise applications, debugging complex workflows and designing reliable AI-powered backend systems.",
  ],
  confidentiality: [
    "This project was developed as part of my professional internship. Proprietary source code, internal API endpoints, company data and confidential business rules are intentionally excluded.",
    "This case study presents a high-level overview of the project, my technical contributions and engineering learnings without disclosing confidential company information.",
  ],
};
