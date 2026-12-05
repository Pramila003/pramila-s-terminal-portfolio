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
    subtitle: "AI-Powered Personal LinkedIn Automation Assistant",
    category: "Personal Project",
    filter: "Personal",
    status: "In Progress",
    description:
      "An AI-powered personal LinkedIn automation assistant designed to generate, evaluate and publish professional content using agentic workflows, GitHub MCP, LinkedIn MCP and human-in-the-loop approval. Built to automate my own repetitive LinkedIn content creation tasks.",
    features: ["Intelligent agentic workflow orchestration", "GitHub MCP and LinkedIn MCP integration", "AI-powered post generation and evaluation", "Stateful missing-information collection", "Human-in-the-loop approval", "Planned automated post scheduling"],
    planned: ["Post scheduling"],
    tech: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI", "MCP", "GitHub MCP", "LinkedIn MCP", "OAuth 2.0"],
    featuredTech: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI", "MCP", "GitHub MCP", "LinkedIn MCP", "OAuth 2.0"],
    github: "",
  },
  {
    slug: "travelmate-ai",
    title: "TravelMate AI",
    subtitle: "Intelligent Multi-Agent Travel Planning Assistant",
    category: "Personal Project",
    filter: "Personal",
    description:
      "An AI-powered travel planning assistant designed to simplify travel planning through specialized AI agents, intelligent task decomposition, collaborative workflows and personalized itinerary generation.",
    features: ["Multi-agent AI architecture", "Specialized AI agent collaboration", "Intelligent task decomposition", "Personalized travel recommendations", "Budget-aware travel planning", "Structured itinerary generation", "Coordinated workflow execution"],
    tech: ["Python", "Agentic AI", "LLMs", "Multi-Agent Systems"],
    github: "",
  },
  {
    slug: "smart-exam-evaluator",
    title: "Smart Exam Evaluator",
    subtitle: "Intelligent Answer Sheet Evaluation Using OCR & NLP",
    category: "Academic Project",
    filter: "Academic",
    description:
      "An intelligent Django-based examination evaluation system that combines Optical Character Recognition, Natural Language Processing, hybrid answer scoring and teacher-controlled assessment to automate answer sheet evaluation.",
    features: ["OCR-based document text extraction", "OpenCV image preprocessing", "Objective and subjective answer evaluation", "Hybrid keyword matching and text similarity scoring", "Dedicated teacher and student modules", "Automated result generation", "Teacher review and manual marks override"],
    tech: ["Python", "Django", "OpenCV", "Tesseract OCR", "Pytesseract", "NLTK", "SQLite", "NLP", "pdf2image"],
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

export const linkpilotCaseStudy = {
  overview: [
    "LinkPilot AI is an AI-powered personal automation assistant designed to simplify my LinkedIn content creation, evaluation and publishing process.",
    "I am developing this project exclusively for my personal use to reduce the repetitive effort involved in writing professional LinkedIn posts and maintaining an active LinkedIn presence.",
    "The project combines agentic AI, intelligent workflow orchestration, LinkedIn MCP, GitHub MCP and human-in-the-loop approval to automate text-based content creation and publishing through natural language interactions. The project is currently under active development.",
  ],
  motivation: [
    "As an AI and Backend Developer, I regularly work on technical projects, explore new technologies and learn new concepts that I want to share on LinkedIn. However, manually writing professional posts every time can be time-consuming and repetitive.",
    "I often find myself postponing content creation because of the effort involved. Instead of repeatedly performing these tasks manually, I decided to develop my own intelligent automation assistant that can generate, evaluate and publish LinkedIn content based on my instructions.",
    "LinkPilot AI is specifically designed for my personal LinkedIn account rather than as a multi-user commercial application.",
  ],
  objectives: [
    "Automate my personal LinkedIn content creation process.", "Reduce repetitive manual effort.", "Generate professional posts from simple topics or titles.", "Retrieve technical project information directly from GitHub.", "Generate project-based LinkedIn posts.", "Evaluate and refine AI-generated content.", "Maintain conversational context across multiple interactions.", "Request only missing information.", "Maintain control over publishing through human approval.", "Support automated post scheduling in future development.",
  ],
  technologies: [
    { title: "Programming Language", items: ["Python"] }, { title: "Backend Framework", items: ["FastAPI"] }, { title: "AI Frameworks", items: ["LangChain", "LangGraph"] }, { title: "LLM Integration", items: ["OpenAI"] }, { title: "Tool Integration", items: ["Model Context Protocol (MCP)"] }, { title: "LinkedIn Integration", items: ["LinkedIn MCP Server"] }, { title: "GitHub Integration", items: ["GitHub MCP Server"] }, { title: "Authentication", items: ["OAuth 2.0 for LinkedIn"] }, { title: "Version Control", items: ["Git", "GitHub"] },
  ],
  features: [
    { title: "Intelligent Intent Identification", description: "Identifies my requirements and selects the appropriate workflow based on my request, such as generating a general post, creating a project-based post or scheduling content." },
    { title: "AI-Powered Post Generation", description: "Generates professional LinkedIn posts based on a topic, title, instructions and available contextual information without requiring me to write every post manually." },
    { title: "GitHub MCP Integration", description: "Uses GitHub MCP to retrieve repository information, README files, project descriptions, technologies and features to provide technical context for content generation." },
    { title: "LinkedIn MCP Integration", description: "Uses LinkedIn MCP to perform supported and authorized LinkedIn operations, enabling controlled publishing to my personal LinkedIn account." },
    { title: "Project-Based Content Generation", description: "Generates professional LinkedIn posts about my technical projects using information retrieved through GitHub MCP and requests a repository URL when required information is unavailable." },
    { title: "Post Evaluation and Refinement", description: "Evaluates generated posts for relevance, professional tone, clarity, readability, technical accuracy, structure and alignment with my instructions before refinement." },
    { title: "Intelligent Missing-Information Collection", description: "Identifies the information required for a workflow and requests only missing details while preserving previously provided information in conversational state." },
    { title: "Human-in-the-Loop Approval", description: "Presents generated LinkedIn posts for review before publishing. I can approve, modify, regenerate or cancel the post." },
    { title: "Automated Post Scheduling — Planned", description: "Planned scheduling will allow a publishing date, time and timezone to be specified so approved content can be published automatically in the future." },
  ],
  architecture: {
    caption: "Proposed System Architecture — Under Development",
    branches: [
      { title: "General Post Workflow", steps: ["Collect topic or title.", "Collect additional instructions if required."] },
      { title: "Project-Based Post Workflow", steps: ["Collect GitHub repository URL if missing.", "Retrieve repository information using GitHub MCP.", "Extract relevant technical context."] },
    ],
  },
  missingInformation: [
    "Identify Intent", "Identify Required Fields", "Check Available Information", "Is All Required Information Available?", "Identify missing fields", "Ask only for missing information", "Receive response", "Update conversational state", "Return to required information validation", "Retrieve GitHub information when required", "Generate content", "Evaluate content", "Present content for approval",
  ],
  samplePost: "Excited to share my personal project, TravelMate AI — an intelligent multi-agent travel planning assistant! This project explores how collaborative AI agents can simplify travel planning by generating personalized recommendations and structured travel itineraries. Building this project helped me explore agentic AI, multi-agent collaboration and intelligent workflow orchestration.\n\n#AgenticAI #ArtificialIntelligence #Python #MultiAgentSystems #AIEngineering",
  challenges: [
    { title: "Incomplete User Requests", problem: "A short request may not contain all the information required for generating a relevant LinkedIn post.", solution: "Introduce intent-specific validation and an intelligent missing-information loop that collects only the required details." },
    { title: "Repetitive Information Collection", problem: "The LLM may repeatedly ask for information that has already been provided.", solution: "Use conversational state management to preserve previously collected information and identify only the remaining missing fields." },
    { title: "Technical Accuracy in Project Posts", problem: "Generating project-based posts without sufficient technical context may result in inaccurate or incomplete project descriptions.", solution: "Integrate GitHub MCP to retrieve relevant repository information and use it as context for content generation." },
    { title: "Content Quality and Consistency", problem: "LLM-generated content may vary in quality, relevance and professional tone.", solution: "Separate content generation and evaluation into dedicated tools to support structured evaluation and refinement." },
    { title: "Safe Automated Publishing", problem: "Automatically publishing AI-generated content without review may result in unintended or inaccurate posts.", solution: "Introduce human-in-the-loop approval so publishing occurs only after explicit confirmation." },
    { title: "External Platform Integration", problem: "GitHub and LinkedIn operations require appropriate authentication, permissions and controlled access.", solution: "Integrate MCP servers and appropriate authentication mechanisms to perform supported external operations securely." },
    { title: "Scheduled Execution", problem: "Publishing content at a future time requires persistent scheduling, timezone validation and reliable execution.", solution: "Develop a scheduling mechanism that stores approved publishing tasks and executes them at the specified time." },
  ],
  decisions: [
    { title: "Why LangGraph?", description: "To manage stateful conversations, conditional routing and multi-step agentic workflows." }, { title: "Why GitHub MCP?", description: "To retrieve relevant technical project information directly from GitHub repositories instead of manually providing project descriptions." }, { title: "Why LinkedIn MCP?", description: "To provide a standardized tool-based integration for supported LinkedIn operations." }, { title: "Why Separate Generation and Evaluation Tools?", description: "To improve modularity, maintainability and control over AI-generated content." }, { title: "Why Human-in-the-Loop?", description: "To maintain complete control over my professional content and prevent unintended publishing." }, { title: "Why Stateful Workflows?", description: "To preserve previously collected information and prevent repetitive questions during multi-turn conversations." }, { title: "Why OAuth?", description: "To enable authorized platform access without directly sharing account passwords with the application." }, { title: "Why a Single-User Architecture?", description: "LinkPilot AI is designed exclusively for my personal use, allowing focus on personalized automation, workflow reliability and content quality without unnecessary multi-user complexity." },
  ],
  roadmap: {
    completed: ["Project initialization and backend setup.", "Basic FastAPI application.", "LinkedIn OAuth authentication setup.", "Initial MCP tool exploration and testing.", "System architecture and workflow planning."],
    development: ["LinkedIn MCP integration.", "GitHub MCP integration.", "AI-powered post generation.", "Content evaluation and refinement.", "Intent-based workflow orchestration.", "Intelligent missing-information collection.", "GitHub-based project content generation.", "Conversational state management.", "Post preview and human approval.", "End-to-end LinkedIn publishing."],
    planned: ["Automated post scheduling.", "Date, time and timezone validation.", "Persistent scheduled-task management.", "Publishing history and status tracking.", "Error handling and retry mechanisms.", "Personalized content generation preferences.", "Workflow monitoring and observability."],
  },
  outcomes: ["Reduce the time and effort required to create LinkedIn posts.", "Maintain a consistent professional LinkedIn presence.", "Automate repetitive content creation tasks.", "Generate technically relevant project-based posts using GitHub information.", "Improve content quality through evaluation and refinement.", "Maintain complete control over publishing.", "Build a reliable personal AI automation assistant."],
  learnings: "Through the development of LinkPilot AI, I am strengthening my practical understanding of agentic AI architecture, LangGraph workflow orchestration, MCP integration, OAuth authentication, external API integration, conversational state management and human-in-the-loop systems. This project also provides an opportunity to apply AI engineering concepts to a real problem in my daily professional life.",
  statusNotice: "LinkPilot AI is an independent personal project developed exclusively for my own use. It is currently under active development, with additional automation capabilities planned for future releases. This project is not affiliated with or endorsed by LinkedIn or GitHub.",
};

export const travelmateCaseStudy = {
  overview: [
    "TravelMate AI is an AI-powered travel planning assistant designed to simplify the process of planning trips through intelligent multi-agent collaboration.",
    "The project explores how multiple specialized AI agents can work together to understand travel requirements, gather relevant information, generate personalized recommendations and prepare structured travel itineraries.",
    "Instead of relying on a single AI agent to handle the entire travel planning process, TravelMate AI follows a multi-agent approach in which different responsibilities are distributed across specialized agents. The objective is to make travel planning more personalized, organized and efficient through natural language interactions.",
  ],
  motivation: [
    "Planning a trip often requires researching destinations, tourist attractions, accommodation options, transportation facilities and travel expenses. Collecting and organizing this information manually across different platforms can be time-consuming.",
    "I wanted to explore how agentic AI could simplify this process by dividing a complex travel planning task into smaller responsibilities and allowing specialized AI agents to collaborate toward a common objective.",
    "TravelMate AI was developed as a personal project to explore the practical implementation of multi-agent systems and intelligent workflow orchestration.",
  ],
  problem: [
    "Searching for information across multiple platforms.", "Finding destinations and attractions based on personal preferences.", "Organizing activities into structured itineraries.", "Managing travel plans within a specified budget.", "Coordinating multiple aspects of a trip.", "Spending considerable time researching and comparing available options.",
  ],
  objectives: [
    "Explore practical multi-agent AI architecture.", "Understand natural language travel requirements.", "Distribute complex tasks across specialized agents.", "Generate personalized travel recommendations.", "Create structured day-wise travel itineraries.", "Consider travel preferences and budget constraints.", "Coordinate information between multiple agents.", "Generate a consolidated travel plan.",
  ],
  technologies: [
    { title: "Programming Language", items: ["Python"] }, { title: "AI Approach", items: ["Agentic AI", "Large Language Models"] }, { title: "Architecture", items: ["Multi-Agent Systems"] },
  ],
  agents: [
    { title: "Travel Planning Agent", description: "Understands travel requirements and coordinates the overall planning process.", responsibilities: ["Identify the destination.", "Understand travel duration.", "Identify travel preferences.", "Understand budget constraints.", "Coordinate specialized agents."] },
    { title: "Destination Research Agent", description: "Collects relevant destination information.", responsibilities: ["Identify tourist attractions.", "Explore local activities.", "Recommend places to visit.", "Gather destination-specific information."] },
    { title: "Accommodation Agent", description: "Identifies suitable accommodation options.", responsibilities: ["Consider accommodation preferences.", "Identify suitable locations.", "Consider budget constraints.", "Generate accommodation recommendations."] },
    { title: "Transportation Agent", description: "Explores transportation requirements.", responsibilities: ["Identify transportation options.", "Consider connectivity between destinations.", "Support efficient travel planning."] },
    { title: "Budget Planning Agent", description: "Organizes estimated travel expenses.", responsibilities: ["Estimate accommodation expenses.", "Consider transportation costs.", "Estimate activity-related expenses.", "Prepare an overall budget breakdown."] },
    { title: "Itinerary Planning Agent", description: "Combines information from specialized agents into a structured travel itinerary.", responsibilities: ["Organize activities day by day.", "Combine destination recommendations.", "Consider travel duration and preferences.", "Generate a consolidated travel plan."] },
  ],
  features: [
    { title: "Natural Language Travel Planning", description: "Allows travel requirements to be expressed through conversational language.", verified: false }, { title: "Multi-Agent Collaboration", description: "Distributes travel planning responsibilities across specialized AI agents working toward a common objective.", verified: false }, { title: "Personalized Recommendations", description: "Generates travel suggestions based on destination, budget, duration and individual preferences.", verified: false }, { title: "Intelligent Task Decomposition", description: "Breaks complex travel planning requests into smaller, manageable tasks.", verified: false }, { title: "Destination Exploration", description: "Provides relevant information about tourist attractions, local activities and places of interest.", verified: false }, { title: "Budget-Aware Planning", description: "Considers specified budget constraints while preparing recommendations and estimated expenses.", verified: false }, { title: "Structured Itinerary Generation", description: "Organizes available recommendations into a structured day-wise travel plan.", verified: false }, { title: "Consolidated Travel Response", description: "Combines multiple agent outputs into a unified and readable response.", verified: false },
  ],
  workflow: ["Travel Request", "Requirement Identification", "Task Decomposition", "Specialized Agent Execution", "Information Consolidation", "Itinerary Generation", "Final Travel Plan"],
  challenges: [
    { title: "Handling Complex Travel Requests", problem: "Travel planning involves multiple interconnected responsibilities that can be difficult to manage through a single AI agent.", solution: "Divide the overall planning task into smaller responsibilities and distribute them across specialized agents." }, { title: "Agent Responsibility Management", problem: "Multiple agents may generate overlapping or irrelevant information when their responsibilities are not clearly defined.", solution: "Define clear agent roles, objectives and expected outputs to maintain separation of responsibilities." }, { title: "Information Sharing Between Agents", problem: "Individual agent outputs must be available to other relevant agents to generate a consistent travel plan.", solution: "Use coordinated workflow execution and shared planning context to support information exchange." }, { title: "Maintaining Travel Constraints", problem: "Generated recommendations may not align with the specified budget, travel duration or personal preferences.", solution: "Preserve relevant travel requirements throughout the planning workflow and use them as context during recommendation generation." }, { title: "Consolidating Multiple Agent Outputs", problem: "Individual agent responses may be fragmented, inconsistent or difficult to understand.", solution: "Introduce a final consolidation stage that organizes relevant information into a unified travel itinerary." }, { title: "Reliability of Travel Information", problem: "Travel prices, availability, transportation schedules and destination information may change over time.", solution: "Use appropriate external information sources where available and distinguish estimated recommendations from verified real-time information." },
  ],
  decisions: [
    { title: "Why Multi-Agent Architecture?", description: "Travel planning involves multiple specialized responsibilities. A multi-agent architecture allows these responsibilities to be separated into smaller tasks rather than assigning everything to a single agent." }, { title: "Why Specialized Agents?", description: "Specialized agents provide clearer responsibility boundaries and allow individual planning components to be developed, evaluated and improved independently." }, { title: "Why Workflow Orchestration?", description: "Workflow orchestration helps coordinate agent execution, manage dependencies and ensure that relevant information is available at the appropriate stage." }, { title: "Why Shared Context?", description: "Shared context helps maintain consistency across agent operations by preserving travel requirements and relevant intermediate results." }, { title: "Why Structured Output?", description: "Structured output makes the generated travel plan easier to understand, display and process within an application." }, { title: "Why Modular Architecture?", description: "A modular architecture allows individual agents, tools and planning components to be modified or extended without redesigning the entire system." },
  ],
  futureEnhancements: ["Real-time weather information.", "Live hotel and flight information.", "Map and route integration.", "More accurate travel expense estimation.", "Personalized travel preference memory.", "Interactive itinerary modification.", "Multi-destination travel planning.", "Improved agent evaluation and monitoring.", "Travel plan export functionality.", "Improved handling of external service failures."],
  learnings: "Through TravelMate AI, I explored how multiple AI agents can collaborate to solve complex tasks. The project helped me understand the importance of agent specialization, task decomposition, workflow orchestration, context sharing and modular system architecture. It also provided an opportunity to explore how large language models can be used beyond basic conversational applications to build coordinated intelligent systems.",
  summary: "TravelMate AI demonstrates the application of multi-agent AI concepts to a practical travel planning problem. The project focuses on transforming complex travel requirements into manageable tasks, coordinating specialized agents and combining their outputs into a structured travel planning experience.",
};

export const smartExamCaseStudy = {
  overview: [
    "Smart Exam Evaluator is an intelligent web-based examination evaluation system designed to simplify and automate the assessment of student answer sheets using Optical Character Recognition (OCR) and Natural Language Processing (NLP).",
    "The application provides separate interfaces for teachers and students, allowing teachers to manage examinations, upload question papers, define evaluation criteria and review generated results. Students can submit their answer sheets for automated evaluation.",
    "The system extracts textual information from uploaded documents, processes the extracted answers and evaluates them using predefined keywords, model answers and text similarity techniques. A hybrid scoring mechanism combines keyword matching and textual similarity to generate marks for subjective answers, while teachers can review and modify automatically generated marks.",
  ],
  motivation: [
    "Traditional examination evaluation requires teachers to manually review a large number of answer sheets, compare student responses with expected answers and assign appropriate marks. This process can be time-consuming, repetitive and difficult to manage consistently.",
    "I wanted to explore how OCR and NLP could be integrated into a web application to reduce manual evaluation effort while maintaining teacher control over the final assessment.",
    "Smart Exam Evaluator was developed to demonstrate how traditional AI techniques can be applied to a practical educational problem without relying entirely on large language models.",
  ],
  problem: ["Time-consuming manual evaluation.", "Repetitive comparison of student answers with expected answers.", "Potential inconsistencies in subjective answer evaluation.", "Difficulty managing large numbers of answer sheets.", "Manual calculation and organization of marks.", "Delays in generating examination results.", "Difficulty extracting information from scanned or handwritten documents."],
  objectives: ["Develop an intelligent examination evaluation web application.", "Extract text from uploaded examination documents using OCR.", "Process extracted textual information using NLP techniques.", "Support objective and subjective answer evaluation.", "Evaluate subjective answers using predefined keywords and model answers.", "Implement a hybrid scoring mechanism.", "Allow teachers to define question-specific evaluation criteria.", "Generate structured examination results.", "Maintain evaluation records.", "Provide teacher review and manual marks modification."],
  technologies: [{ title: "Programming Language", items: ["Python"] }, { title: "Web Framework", items: ["Django"] }, { title: "Frontend", items: ["HTML", "CSS"] }, { title: "Database", items: ["SQLite"] }, { title: "OCR Engine", items: ["Tesseract OCR", "Pytesseract"] }, { title: "Image Processing", items: ["OpenCV"] }, { title: "PDF Processing", items: ["pdf2image"] }, { title: "Natural Language Processing", items: ["NLTK"] }, { title: "Text Similarity", items: ["Python difflib"] }, { title: "Database Management", items: ["Django ORM"] }, { title: "Version Control", items: ["Git", "GitHub"] }],
  roles: [{ title: "Teacher Module", icon: "teacher", responsibilities: ["Creating and managing examinations.", "Uploading question papers.", "Defining model answers.", "Specifying important keywords.", "Configuring evaluation criteria.", "Assigning question-wise marks.", "Reviewing automatically generated results.", "Modifying marks when necessary."] }, { title: "Student Module", icon: "student", responsibilities: ["Accessing available examinations.", "Uploading answer sheets.", "Submitting answers for evaluation.", "Accessing generated examination results."] }],
  features: [{ title: "Examination Management", description: "Allows teachers to create and manage examinations through a centralized web application." }, { title: "Question Paper Processing", description: "Processes uploaded question papers and extracts textual information using OCR techniques." }, { title: "Answer Sheet Upload", description: "Allows students to upload answer sheets for automated processing and evaluation." }, { title: "OCR-Based Text Extraction", description: "Uses Tesseract OCR through Pytesseract to extract textual information from uploaded examination documents. PDF documents can be converted into images using pdf2image before OCR processing." }, { title: "Image Preprocessing", description: "Uses OpenCV-based image processing techniques to prepare document images for OCR processing without claiming specific unverified operations." }, { title: "NLP-Based Answer Processing", description: "Processes extracted answers using text processing and normalization techniques to prepare them for evaluation." }, { title: "Keyword-Based Evaluation", description: "Compares student answers with predefined important keywords specified by the teacher." }, { title: "Text Similarity Evaluation", description: "Compares student answers with teacher-defined model answers using Python's difflib library to calculate textual similarity. This is not semantic similarity or a deep learning model." }, { title: "Hybrid Scoring Mechanism", description: "Combines keyword matching and text similarity scores using a weighted evaluation formula." }, { title: "Automated Result Generation", description: "Calculates marks based on configured evaluation criteria and stores generated results in the database." }, { title: "Teacher Review and Manual Override", description: "Allows teachers to review automatically generated marks and modify them when necessary." }, { title: "Evaluation Logging", description: "Maintains evaluation-related records to support result tracking and review." }],
  pipeline: [{ title: "Document Upload", description: "The teacher or student uploads the required examination document." }, { title: "PDF-to-Image Conversion", description: "When a PDF document is uploaded, pdf2image converts its pages into images for further processing." }, { title: "Image Preprocessing", description: "OpenCV is used to prepare document images for OCR processing." }, { title: "OCR Text Extraction", description: "Tesseract OCR extracts textual information from processed document images through Pytesseract." }, { title: "Text Processing", description: "The extracted text is processed and prepared for comparison with predefined evaluation criteria." }, { title: "Answer Evaluation", description: "Processed student answers are compared with teacher-defined keywords and model answers." }, { title: "Result Generation", description: "Calculated marks and evaluation information are stored in the database and presented through the application." }],
  architectureModels: [{ title: "Exam", description: "Stores examination-related information and supports examination management." }, { title: "QuestionPaper", description: "Stores uploaded question paper information and extracted textual content." }, { title: "EvaluationCriteria", description: "Stores teacher-defined keywords, model answers, scoring weights and question-specific evaluation requirements." }, { title: "AnswerSheet", description: "Stores student answer sheet submissions and associated examination information." }, { title: "Result", description: "Stores generated examination results and calculated marks." }, { title: "EvaluationLog", description: "Maintains evaluation-related records for tracking and reviewing the assessment process." }],
  challenges: [{ title: "Extracting Text from Examination Documents", problem: "Uploaded examination documents may contain scanned pages, images or handwritten content that cannot be processed directly as plain text.", solution: "Implement a document processing pipeline using pdf2image, OpenCV and Tesseract OCR to extract textual information." }, { title: "Handling Variations in Document Quality", problem: "Poor image quality, noise and unclear writing can affect OCR accuracy.", solution: "Use image preprocessing techniques to improve document readability before performing OCR." }, { title: "Evaluating Subjective Answers", problem: "Students may express the same concept using different words and sentence structures. Exact text matching is therefore insufficient.", solution: "Combine keyword matching and textual similarity using a weighted scoring mechanism." }, { title: "Limitations of Keyword Matching", problem: "An answer may contain important keywords without providing a correct or meaningful explanation.", solution: "Combine keyword-based evaluation with textual similarity and retain teacher review for final assessment." }, { title: "Maintaining Evaluation Consistency", problem: "Different answers require different expected concepts, model answers and marking criteria.", solution: "Allow teachers to define question-specific evaluation criteria instead of using one generalized scoring rule." }, { title: "Managing Automated Evaluation Errors", problem: "OCR inaccuracies and limitations of text similarity can lead to incorrect automated marks.", solution: "Provide teachers with the ability to review and modify generated marks." }, { title: "Computational Resource Constraints", problem: "Advanced deep learning models for handwriting recognition and semantic answer evaluation can require significant resources.", solution: "Use traditional OCR and NLP techniques to develop a lightweight evaluation system within available resources and the project timeline." }],
  decisions: [{ title: "Why Django?", description: "Django provides an integrated framework for structured web applications with database management, routing, authentication support and server-side business logic." }, { title: "Why Tesseract OCR?", description: "Tesseract provides an accessible OCR solution that can be integrated into Python applications without developing a complete OCR model from scratch." }, { title: "Why OpenCV?", description: "OpenCV provides image processing capabilities that help prepare scanned documents for OCR." }, { title: "Why Traditional NLP Instead of Large Language Models?", description: "Traditional NLP provides a lightweight and relatively explainable approach to answer evaluation while reducing dependence on external LLM APIs." }, { title: "Why Hybrid Scoring?", description: "Combining keyword matching and textual similarity reduces reliance on a single evaluation technique." }, { title: "Why Teacher-Controlled Evaluation Criteria?", description: "Teachers can specify expected concepts and model answers for individual questions, aligning evaluation with examination requirements." }, { title: "Why Manual Override?", description: "Automated evaluation has limitations, especially for subjective answers and imperfect OCR output. Teacher review allows generated marks to be corrected." }, { title: "Why Django ORM?", description: "Django ORM simplifies database operations and allows examination-related information to be managed using structured Python models." }],
  limitations: ["OCR accuracy depends on document quality and handwriting readability.", "Tesseract may struggle with complex handwritten answers.", "Text similarity does not fully capture semantic meaning.", "Correct answers with significantly different wording may receive lower similarity scores.", "Keyword presence does not guarantee factual correctness.", "Mathematical equations, diagrams and complex answer formats require more specialized evaluation techniques.", "Automated scores require teacher supervision for reliable subjective assessment."],
  future: ["Advanced handwritten text recognition.", "Deep learning-based OCR integration.", "Semantic similarity using sentence embeddings.", "Improved answer segmentation.", "Intelligent question-to-answer mapping.", "Mathematical expression recognition.", "Diagram-based answer evaluation.", "More advanced question-specific scoring rubrics.", "Improved evaluation explainability.", "Background processing for large answer sheet submissions.", "Enhanced result analytics and reporting.", "Automated evaluation quality monitoring."],
  learnings: "Through Smart Exam Evaluator, I gained practical experience in developing an end-to-end Django web application that integrates document processing, OCR, NLP and automated scoring. The project strengthened my understanding of backend development, database modeling, image processing, text similarity, weighted scoring and modular application architecture. It also helped me understand the limitations of traditional AI techniques and the importance of human supervision when developing automated decision-making systems.",
  summary: "Smart Exam Evaluator demonstrates the practical integration of OCR, NLP and web development to address a real educational challenge. The project combines document processing, configurable evaluation criteria, hybrid answer scoring, structured result management and teacher-controlled assessment into a unified examination evaluation application.",
};
