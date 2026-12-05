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

export const rakshanetCaseStudy = {
  overview: ["RakshaNet is a Java-based desktop application designed to support women's safety by providing emergency assistance, safety-related communication and awareness resources through a centralized platform.", "The application brings together emergency SOS alerts, trusted contact management, location-sharing functionality, audio recording, fake calls and self-defense resources. RakshaNet integrates JavaFX for desktop development, Firebase for authentication and cloud data management, and Twilio for SMS-based emergency communication.", "The objective is to provide an accessible interface for safety-related features and trusted-contact communication while supporting preventive safety awareness through educational content, safety tips, helpline information and self-defense resources."],
  motivation: ["Women's safety remains an important social concern, particularly where individuals may require immediate assistance, emergency communication or access to trusted contacts.", "I wanted to explore how software development could bring multiple safety-related features into a single application.", "RakshaNet applies Java programming, desktop development, cloud integration and external communication services to a meaningful real-world problem."],
  problem: ["Difficulty communicating with trusted contacts quickly.", "Limited access to centralized emergency assistance features.", "Difficulty sharing relevant location information.", "Lack of immediate access to emergency helpline information.", "Difficulty documenting incidents.", "Limited awareness of preventive safety measures.", "Dependence on multiple applications for different safety requirements."],
  objectives: ["Develop a user-friendly women's safety desktop application.", "Provide accessible emergency SOS functionality.", "Support emergency communication with trusted contacts.", "Integrate SMS-based communication services.", "Provide location-sharing functionality.", "Implement trusted contact management.", "Provide fake call and audio recording modules.", "Integrate secure user authentication.", "Manage user-related information using cloud-based storage.", "Provide emergency helpline information.", "Promote safety awareness through educational resources.", "Develop a modular JavaFX application."],
  technologies: [{ title: "Programming Language", items: ["Java 17"] }, { title: "Desktop Framework", items: ["JavaFX 21"] }, { title: "Authentication", items: ["Firebase Authentication"] }, { title: "Cloud Database", items: ["Cloud Firestore"] }, { title: "API Integration", items: ["Firestore REST API"] }, { title: "Emergency Communication", items: ["Twilio SMS API"] }, { title: "Multimedia", items: ["JavaFX Media", "MediaPlayer"] }, { title: "Version Control", items: ["Git", "GitHub"] }],
  modules: [{ title: "Home Dashboard", icon: "home", description: "Centralized access to safety features, daily tips, alerts, educational videos, awareness content, gallery content and testimonials." }, { title: "SOS Emergency Assistance", icon: "sos", description: "An accessible emergency assistance feature for supported SMS communication with trusted contacts. Delivery and police notification are not guaranteed." }, { title: "Track Me", icon: "location", description: "A location-related safety interface for sharing relevant location information when supported by the application. Continuous GPS tracking is not claimed." }, { title: "Audio Recording", icon: "recording", description: "Recording-related functionality through the application interface without claiming automatic, background or cloud-synchronized recording." }, { title: "Fake Call", icon: "phone", description: "Simulates an incoming call as an option for disengaging from uncomfortable social situations." }, { title: "Trusted Contacts and Friends", icon: "contacts", description: "Manages trusted individuals through a Friends module and supported Firestore REST API operations." }, { title: "Secret Code", icon: "secret", description: "A dedicated secret code workflow. Exact behavior is not specified without the original implementation source." }, { title: "Self-Defense and Safety Awareness", icon: "awareness", description: "Educational safety resources and self-defense-related information for awareness and preparedness." }, { title: "Emergency Helpline", icon: "helpline", description: "A centralized interface for emergency helpline information without claiming direct emergency-service integration." }, { title: "User Settings", icon: "settings", description: "Supported account and application settings such as help, helpline, feedback, block functionality and logout." }],
  communication: ["The user accesses the emergency SOS feature.", "The application identifies required emergency communication information.", "Relevant trusted contact information is obtained.", "The application prepares an emergency message.", "A request is sent to the Twilio SMS API.", "Twilio processes the communication request.", "The application handles the available response."],
  challenges: [{ title: "Organizing Multiple Safety Features", problem: "Several independent safety features each require their own interface and functionality.", solution: "Organize the application into dedicated JavaFX pages and feature modules with centralized navigation." }, { title: "Integrating Cloud-Based Services with Java", problem: "A Java desktop application needs a communication mechanism for cloud authentication and database services.", solution: "Integrate Firebase Authentication and Firestore REST APIs for supported operations." }, { title: "Emergency SMS Communication", problem: "SMS communication requires messaging infrastructure and an appropriate service.", solution: "Integrate Twilio's programmable SMS API for emergency communication requests." }, { title: "Managing Trusted Contact Information", problem: "Emergency communication requires relevant and organized trusted contact information.", solution: "Use a dedicated Friends module and Firestore REST APIs for supported contact operations." }, { title: "Multimedia Integration", problem: "Safety awareness, fake call and multimedia features require appropriate desktop media handling.", solution: "Use JavaFX multimedia capabilities and appropriate Java file handling." }, { title: "Application Navigation and User Experience", problem: "Important safety features should be easy to locate.", solution: "Use a centralized dashboard with dedicated navigation options." }, { title: "External Service Dependencies", problem: "Cloud and SMS features depend on network connectivity and valid configuration.", solution: "Communicate unavailable functionality and only claim verified error handling." }, { title: "Privacy and Sensitive Information", problem: "Safety applications may handle contact details, location and recorded audio.", solution: "Limit unnecessary data exposure without claiming unverified security certifications." }],
  decisions: [{ title: "Why Java?", description: "An object-oriented environment for structured and modular desktop applications." }, { title: "Why JavaFX?", description: "GUI components, navigation, event handling and multimedia capabilities." }, { title: "Why Firebase Authentication?", description: "An external authentication service without building the entire system from scratch." }, { title: "Why Cloud Firestore?", description: "Cloud-based document storage for supported user-related information." }, { title: "Why REST APIs?", description: "Standardized HTTP communication between the Java application and external services." }, { title: "Why Twilio?", description: "Programmable communication services for exploring SMS workflows." }, { title: "Why Modular Application Design?", description: "Dedicated modules improve organization and independent maintenance." }, { title: "Why a Centralized Dashboard?", description: "Organized access to multiple safety-related features." }, { title: "Why Combine Emergency Assistance and Safety Awareness?", description: "Supports both emergency preparedness and preventive safety awareness." }],
  limitations: ["Primarily desktop-based rather than a portable mobile safety application.", "Emergency communication depends on internet connectivity and external service availability.", "Twilio trial accounts may impose recipient and messaging restrictions.", "SMS requests do not guarantee successful delivery or an immediate response.", "Location functionality depends on the available implementation.", "Continuous background location tracking is not guaranteed.", "Audio recording depends on device capabilities and permissions.", "Cloud features depend on valid authentication and service configuration.", "The application is not a replacement for official emergency services.", "Production deployment would require additional reliability, security and privacy testing."],
  future: ["Android or cross-platform mobile application.", "Real-time GPS location sharing.", "Permission-based background location monitoring.", "Improved emergency contact management.", "Multiple emergency communication channels.", "Emergency message delivery status tracking.", "Offline access to essential safety resources.", "Improved emergency communication reliability.", "Secure recording storage and management.", "Configurable emergency message templates.", "Enhanced accessibility features.", "Multilingual application support.", "Improved authentication and account security.", "Production-ready external service configuration.", "Improved logging and error handling.", "Additional privacy controls.", "Comprehensive application testing."],
  learnings: "Through RakshaNet, I gained practical experience in developing a feature-rich JavaFX desktop application and integrating external cloud and communication services. The project strengthened my understanding of Java, JavaFX GUI development, modular architecture, event-driven programming, Firebase Authentication, Cloud Firestore, REST APIs, SMS integration, multimedia handling and responsible software design for safety-related use cases.",
  summary: "RakshaNet demonstrates the practical application of Java, JavaFX, cloud services and external API integration to address a meaningful social problem. It combines emergency assistance, trusted contact management, SMS communication, safety awareness, multimedia functionality and authentication into a centralized desktop application.",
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

export const projectCategories = ["Professional", "Personal", "Academic", "Machine Learning"] as const;
export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectIcon = "bot" | "scan" | "workflow" | "map" | "file" | "shield";

export type Project = {
  slug: string;
  title: string;
  category: string;
  filters: ProjectCategory[];
  cardDescription: string;
  featuredHighlights: string[];
  featuredTech: string[];
  icon: ProjectIcon;
  route: string;
  status?: string;
  description: string;
  features?: string[];
  planned?: string[];
  tech: string[];
  github?: string; // "" = link not added yet
  caseStudy?: boolean;
  subtitle?: string;
  role?: string;
  sourceNote?: string;
};

export function filterProjects(projectList: readonly Project[], filter: "All" | ProjectCategory): Project[] {
  return filter === "All" ? [...projectList] : projectList.filter((project) => project.filters.includes(filter));
}

export const projects: Project[] = [
  {
    slug: "itsm-desk-agent",
    title: "ITSM Desk Agent",
    subtitle: "AI-Powered IT Service Management Assistant",
    category: "Professional Internship Project",
    filters: ["Professional"],
    cardDescription: "An AI-powered IT service management assistant combining deterministic workflows, semantic retrieval and agentic AI for reliable enterprise service operations.",
    featuredHighlights: ["Hybrid deterministic and agentic architecture.", "Structured service creation with fallback.", "Human-in-the-loop confirmation."],
    featuredTech: ["Python", "FastAPI", "LangGraph", "Qdrant", "MongoDB"],
    icon: "bot",
    route: "/case-study/itsm-desk-agent",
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
    sourceNote: "Proprietary source code · Professional internship project",
    caseStudy: true,
  },
  {
    slug: "road-object-detection",
    title: "AI-Powered Road Monitoring & Object Detection",
    subtitle: "Custom YOLO Fine-Tuning for Road Hazards and Environmental Object Detection",
    category: "Professional Internship Project",
    filters: ["Professional", "Machine Learning"],
    cardDescription: "A computer vision system for detecting potholes, garbage, vehicles and pedestrians using custom dataset engineering and fine-tuned YOLO models.",
    featuredHighlights: ["Custom dataset and negative sample engineering.", "YOLOv8, YOLO11 and YOLO26 comparison.", "False-positive reduction and YOLO11 selection."],
    featuredTech: ["Python", "YOLO11", "Computer Vision", "Deep Learning", "Transfer Learning"],
    icon: "scan",
    route: "/case-study/road-object-detection",
    status: "Internship Project",
    description: "A computer vision-based object detection system developed to identify potholes, garbage, vehicles and pedestrians in road environments. The project focuses on custom dataset engineering, YOLO model fine-tuning, false-positive reduction and comparative evaluation of YOLOv8, YOLO11 and YOLO26. YOLO11 was selected based on observed detection quality during comparative evaluation.",
    features: ["Custom object detection dataset preparation", "Pothole and garbage detection", "Person and vehicle detection", "Bounding-box annotation management", "Duplicate and near-duplicate image identification", "Negative sample integration", "False-positive analysis and reduction", "YOLOv8, YOLO11 and YOLO26 comparison", "YOLO11 model selection", "Iterative dataset and model improvement"],
    tech: ["Python", "YOLOv8", "YOLO11", "YOLO26", "Computer Vision", "Deep Learning", "Object Detection", "Dataset Engineering", "Transfer Learning"],
    caseStudy: true,
  },
  {
    slug: "linkpilot-ai",
    title: "LinkPilot AI",
    subtitle: "AI-Powered Personal LinkedIn Automation Assistant",
    category: "Personal Project",
    filters: ["Personal"],
    cardDescription: "A personal AI-powered LinkedIn automation assistant designed to generate, evaluate and publish professional content through intelligent workflows and human approval.",
    featuredHighlights: ["AI-powered post generation and evaluation.", "GitHub MCP and LinkedIn MCP integration.", "Stateful information collection and approval workflows."],
    featuredTech: ["Python", "FastAPI", "LangGraph", "MCP", "OpenAI"],
    icon: "workflow",
    route: "/projects/linkpilot-ai",
    status: "In Progress",
    description:
      "An AI-powered personal LinkedIn automation assistant designed to generate, evaluate and publish professional content using agentic workflows, GitHub MCP, LinkedIn MCP and human-in-the-loop approval. Built to automate my own repetitive LinkedIn content creation tasks.",
    features: ["Intelligent agentic workflow orchestration", "GitHub MCP and LinkedIn MCP integration", "AI-powered post generation and evaluation", "Stateful missing-information collection", "Human-in-the-loop approval", "Planned automated post scheduling"],
    planned: ["Post scheduling"],
    tech: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI", "MCP", "GitHub MCP", "LinkedIn MCP", "OAuth 2.0"],
    github: "",
  },
  {
    slug: "travelmate-ai",
    title: "TravelMate AI",
    subtitle: "Intelligent Multi-Agent Travel Planning Assistant",
    category: "Personal Project",
    filters: ["Personal"],
    cardDescription: "An intelligent multi-agent travel planning assistant designed to generate personalized travel recommendations and structured itineraries through collaborative AI workflows.",
    featuredHighlights: ["Multi-agent architecture.", "Intelligent task decomposition.", "Personalized, budget-aware itinerary planning."],
    featuredTech: ["Python", "Agentic AI", "LLMs", "Multi-Agent Systems"],
    icon: "map",
    route: "/projects/travelmate-ai",
    description:
      "An AI-powered travel planning assistant designed to simplify travel planning through specialized AI agents, intelligent task decomposition, collaborative workflows and personalized itinerary generation.",
    features: ["Multi-agent AI architecture", "Specialized AI agent collaboration", "Intelligent task decomposition", "Personalized travel recommendations", "Budget-aware travel planning", "Structured itinerary generation", "Coordinated workflow execution"],
    tech: ["Python", "Agentic AI", "LLMs", "Multi-Agent Systems"],
    github: "https://github.com/Pramila003/TravelMate-AI---a-multiagent-travel-planner-",
  },
  {
    slug: "smart-exam-evaluator",
    title: "Smart Exam Evaluator",
    subtitle: "Intelligent Answer Sheet Evaluation Using OCR & NLP",
    category: "Academic Project",
    filters: ["Academic"],
    cardDescription: "A Django-based examination evaluation system combining OCR, NLP and hybrid answer scoring to simplify answer sheet assessment while retaining teacher control.",
    featuredHighlights: ["OCR-based answer sheet processing.", "Hybrid keyword and similarity scoring.", "Teacher review and marks override."],
    featuredTech: ["Python", "Django", "OpenCV", "Tesseract", "NLP"],
    icon: "file",
    route: "/projects/smart-exam-evaluator",
    description:
      "An intelligent Django-based examination evaluation system that combines Optical Character Recognition, Natural Language Processing, hybrid answer scoring and teacher-controlled assessment to automate answer sheet evaluation.",
    features: ["OCR-based document text extraction", "OpenCV image preprocessing", "Objective and subjective answer evaluation", "Hybrid keyword matching and text similarity scoring", "Dedicated teacher and student modules", "Automated result generation", "Teacher review and manual marks override"],
    tech: ["Python", "Django", "OpenCV", "Tesseract OCR", "Pytesseract", "NLTK", "SQLite", "NLP", "pdf2image"],
    github: "https://github.com/Pramila003/BE_Final_Project",
  },
  {
    slug: "handwritten-ocr",
    title: "Handwritten OCR Using HOG + SVM",
    subtitle: "Classical Machine Learning-Based Handwritten Character Recognition",
    category: "Professional Internship Project",
    filters: ["Professional", "Machine Learning"],
    cardDescription: "A classical machine learning system for handwritten character recognition using image preprocessing, HOG feature extraction and SVM classification.",
    featuredHighlights: ["EMNIST dataset and character segmentation.", "HOG feature extraction and SVM classification.", "CER and WER evaluation."],
    featuredTech: ["Python", "OpenCV", "Scikit-learn", "HOG", "SVM"],
    icon: "scan",
    route: "/projects/handwritten-ocr",
    description:
      "A handwritten character recognition system developed using classical machine learning and computer vision techniques. The project combines OpenCV-based image preprocessing, Histogram of Oriented Gradients feature extraction and Support Vector Machine classification trained on the EMNIST ByClass dataset.",
    features: ["EMNIST ByClass dataset", "Handwritten character recognition", "OpenCV image preprocessing", "Otsu thresholding", "Contour-based character segmentation", "HOG feature extraction", "SVM classification using an RBF kernel", "Model training and serialization", "Character Error Rate and Word Error Rate evaluation"],
    tech: ["Python", "OpenCV", "Scikit-learn", "Scikit-image", "NumPy", "Pandas", "HOG", "SVM", "EMNIST"],
    github: "",
  },
  {
    slug: "rakshanet",
    title: "RakshaNet — Women's Safety Application",
    subtitle: "Women's Safety and Emergency Assistance Application",
    category: "Academic Project",
    filters: ["Academic"],
    cardDescription: "A JavaFX desktop application supporting women's safety through emergency assistance, trusted-contact communication, location sharing and preventive safety resources.",
    featuredHighlights: ["Emergency SOS and trusted-contact management.", "Firebase authentication and cloud integration.", "Twilio SMS and safety assistance features."],
    featuredTech: ["Java", "JavaFX", "Firebase", "Firestore", "Twilio"],
    icon: "shield",
    route: "/projects/rakshanet",
    description:
      "A JavaFX-based desktop application designed to support women's safety through emergency assistance, SOS alerts, trusted contact management, location-sharing functionality, fake calls, safety resources and defensive awareness.",
    features: ["JavaFX-based desktop application", "Emergency SOS assistance", "Trusted contact management", "Location-sharing functionality", "Fake call functionality", "Audio recording module", "Firebase authentication", "Firestore REST API integration", "Twilio SMS integration", "Safety awareness and self-defense resources"],
    tech: ["Java", "JavaFX", "Firebase Authentication", "Cloud Firestore", "REST API", "Twilio"],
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

export const handwrittenOcrCaseStudy = {
  overview: ["Handwritten OCR Using HOG + SVM is a computer vision and classical machine learning project designed to recognize handwritten characters from image-based inputs.", "The recognition pipeline combines OpenCV-based image preprocessing, contour-based character segmentation, Histogram of Oriented Gradients (HOG) feature extraction and Support Vector Machine (SVM) classification.", "The classification model is trained using a subset of the EMNIST ByClass dataset. The project focuses on traditional image processing, handcrafted features and supervised classification rather than deep learning architectures, and explores CER/WER evaluation."],
  motivation: ["Handwritten text recognition is an important computer vision problem with applications in document digitization, education, handwritten forms and information extraction.", "I wanted to understand how handwritten recognition could be implemented using classical machine learning rather than treating OCR as a black-box service.", "The project provided practical experience in preprocessing, segmentation, handcrafted features, supervised learning, model inference and performance evaluation within available computational resources."],
  problem: ["Different handwriting styles.", "Variations in character shape and size.", "Differences in writing thickness.", "Poor image quality and background noise.", "Similar-looking characters.", "Touching or overlapping characters.", "Difficulty identifying individual characters.", "Computational requirements of advanced recognition models."],
  objectives: ["Understand handwritten character recognition fundamentals.", "Prepare and process EMNIST ByClass.", "Apply image preprocessing.", "Normalize character images to a consistent size.", "Implement contour-based segmentation.", "Extract features using HOG.", "Train an SVM model.", "Predict handwritten character images.", "Serialize the trained model.", "Explore text reconstruction.", "Evaluate CER and WER.", "Understand classical OCR limitations."],
  technologies: [{ title: "Programming", items: ["Python"] }, { title: "Computer Vision", items: ["OpenCV"] }, { title: "Feature Extraction", items: ["HOG", "Scikit-image"] }, { title: "Machine Learning", items: ["Scikit-learn", "SVM"] }, { title: "Dataset", items: ["EMNIST ByClass"] }, { title: "Data Processing", items: ["NumPy", "Pandas"] }, { title: "Model Persistence", items: ["svm_handwriting_model.pkl"] }, { title: "Evaluation", items: ["CER", "WER", "IAM samples"] }],
  preprocessing: ["Image Input", "Grayscale Conversion", "Otsu Thresholding", "Contour-Based Character Segmentation", "Resize to 28 × 28", "HOG Feature Preparation"],
  training: ["EMNIST ByClass Dataset", "Dataset Subsampling (~20,000 samples)", "Image Reconstruction", "Image Preprocessing", "HOG Feature Extraction", "SVM Training (RBF, C=10)", "Model Evaluation", "Serialized SVM Model"],
  inference: ["Handwritten Input Image", "Image Preprocessing", "Character Segmentation", "Resize to 28 × 28", "HOG Feature Extraction", "Load Trained SVM", "Character Classification", "Class Label Mapping", "Recognized Character Sequence"],
  challenges: [{ title: "Variations in Handwriting", problem: "Different individuals write the same character using different shapes, sizes and styles.", solution: "Use a handwritten dataset and HOG features to represent local shape and gradient information." }, { title: "Inconsistent Image Dimensions", problem: "Characters may have different image sizes, making direct feature comparison difficult.", solution: "Resize character images to a consistent 28 × 28 input size." }, { title: "Foreground and Background Separation", problem: "Background intensity and document quality can affect character identification.", solution: "Use Otsu thresholding to separate foreground regions from the background." }, { title: "Character Segmentation", problem: "Text images may contain multiple characters that must be separated before classification.", solution: "Use contour detection and bounding boxes, while acknowledging touching and cursive limitations." }, { title: "Meaningful Feature Representation", problem: "Raw pixels may not be ideal for traditional machine learning.", solution: "Use HOG to extract structured gradient and shape features." }, { title: "Nonlinear Character Classification", problem: "Character classes may not be separable by linear boundaries.", solution: "Use an RBF-kernel SVM to model nonlinear relationships." }, { title: "Computational Resource Constraints", problem: "Large datasets require significant memory and compute.", solution: "Use a manageable subset of approximately 20,000 EMNIST samples." }, { title: "Similar-Looking Characters", problem: "Characters such as O/0 and I/l may look similar.", solution: "Recognize this limitation and consider contextual correction as future work." }, { title: "Model Reusability", problem: "Retraining for every prediction is inefficient.", solution: "Serialize the trained model and load it during inference." }, { title: "Complete Text Evaluation", problem: "Character classification alone does not represent sequence quality.", solution: "Explore CER and WER at character and word levels." }],
  decisions: [{ title: "Why Classical Machine Learning?", description: "To understand preprocessing, feature engineering and classification without GPU-intensive neural-network training." }, { title: "Why HOG?", description: "HOG represents local image gradients and character shape, demonstrating feature engineering." }, { title: "Why SVM?", description: "SVM supports high-dimensional feature vectors and nonlinear kernel boundaries." }, { title: "Why RBF?", description: "The RBF kernel models nonlinear relationships between handwritten character features." }, { title: "Why EMNIST ByClass?", description: "It includes digits and uppercase/lowercase letters, making it broader than digits-only MNIST." }, { title: "Why 28 × 28?", description: "A consistent size keeps HOG feature dimensions compatible across training and inference." }, { title: "Why Contour Segmentation?", description: "Contours identify character regions without a separately trained detector." }, { title: "Why Model Serialization?", description: "Saving the model avoids repeating computationally expensive training." }, { title: "Why CER and WER?", description: "They provide complementary character-level and word-level recognition error measures." }],
  limitations: ["Recognition depends on handwriting style and image quality.", "Contour segmentation may fail when characters touch or overlap.", "Cursive handwriting is difficult with individual-character segmentation.", "Similar-looking characters may be misclassified.", "HOG has limitations under significant handwriting variation.", "The SVM does not understand linguistic context.", "Word recognition depends on segmentation and reconstruction.", "A dataset subset may limit handwriting variation.", "The model focuses on supported English characters and digits.", "This is not a production-ready general-purpose OCR engine."],
  future: ["Larger and more representative training data.", "Improved character segmentation.", "Touching-character handling.", "Data augmentation.", "Systematic hyperparameter tuning.", "Alternative classical classifiers.", "CNN-based character recognition.", "CNN-RNN/CTC sequence recognition.", "Transformer-based handwritten text recognition.", "Language-based post-processing.", "Improved word and line segmentation.", "Comprehensive IAM evaluation.", "Confusion matrix and per-class analysis.", "Interactive upload interface.", "Prediction API deployment.", "Complex handwritten document support."],
  learnings: "Through this project, I gained practical experience in a classical machine learning handwritten character recognition pipeline, including dataset preparation, thresholding, contour detection, segmentation, HOG, SVMs, nonlinear kernels, model serialization, CER/WER and computational resource management.",
  summary: "Handwritten OCR Using HOG + SVM demonstrates a traditional computer vision and machine learning pipeline combining dataset preparation, preprocessing, contour segmentation, HOG extraction, SVM classification, model serialization and recognition evaluation.",
};

export const roadObjectDetectionCaseStudy = {
  overview: ["AI-Powered Road Monitoring & Object Detection is a computer vision system developed to identify potholes, garbage, cars and persons in road environments using YOLO-based deep learning models.", "The project focused on custom dataset engineering: collecting relevant images, organizing bounding-box annotations, identifying duplicate samples, incorporating negative images and improving dataset quality through iterative experimentation.", "YOLOv8, YOLO11 and YOLO26 were explored and compared. Based on observed detection quality, YOLO11 was selected as the preferred model. Confidential datasets, source code, weights and internal configurations are not disclosed."],
  problem: ["Limited pothole-specific datasets.", "Insufficient training data.", "Variations in pothole shape, size and appearance.", "Different road surface conditions.", "Persons incorrectly detected as potholes.", "Duplicate and transformed image copies.", "Inconsistent dataset structures and annotations.", "Difficulty selecting an appropriate YOLO generation."],
  objectives: ["Detect potholes and garbage.", "Support car and person detection.", "Collect publicly available datasets.", "Prepare custom datasets and annotations.", "Improve dataset quality and diversity.", "Identify duplicate samples.", "Add negative samples to reduce false positives.", "Fine-tune and compare YOLOv8, YOLO11 and YOLO26.", "Select a suitable model from observed outputs.", "Improve behavior through iterative error analysis."],
  technologies: [{ title: "Programming", items: ["Python"] }, { title: "Object Detection Models", items: ["YOLOv8", "YOLO11", "YOLO26"] }, { title: "Selected Model", items: ["YOLO11"] }, { title: "Computer Vision", items: ["Image-based object detection", "Visual analysis"] }, { title: "Learning Approach", items: ["Deep Learning", "Transfer Learning"] }, { title: "Dataset Sources", items: ["Hugging Face", "Kaggle", "Other public sources"] }, { title: "Dataset Engineering", items: ["Image collection", "Annotations", "Deduplication review", "Negative samples"] }],
  categories: [{ title: "Pothole Detection", description: "Identifies potholes using customized training data; a major focus of dataset preparation and fine-tuning." }, { title: "Garbage Detection", description: "Explores specialized data preparation for garbage detection in road and surrounding environments." }, { title: "Person Detection", description: "Identifies persons and was important during false-positive analysis of pothole predictions." }, { title: "Car Detection", description: "Identifies cars; vehicle-containing images were also used as relevant non-pothole scenarios." }],
  collection: ["Dataset Research", "Dataset Selection", "Dataset Expansion", "Dataset Consolidation"],
  training: ["Select a base YOLO model", "Prepare custom images and labels", "Review dataset quality", "Configure training", "Fine-tune the model", "Perform inference", "Analyze errors", "Add relevant samples and negatives", "Repeat fine-tuning", "Compare model outputs"],
  challenges: [{ title: "Finding Suitable Pothole Datasets", problem: "Public datasets did not always match exact requirements.", solution: "Research Hugging Face, Kaggle and other sources and collect relevant annotated images." }, { title: "Insufficient Dataset Size", problem: "The initial dataset limited appearance and environment diversity.", solution: "Expand it with additional relevant road images." }, { title: "Persons Incorrectly Detected as Potholes", problem: "Initial experimentation revealed false-positive pothole predictions on some person images.", solution: "Analyze errors, add relevant negative samples and fine-tune again." }, { title: "Insufficient Negative Samples", problem: "Pothole-focused images provided limited non-pothole road context.", solution: "Add clean roads and relevant non-target scenarios." }, { title: "Duplicate and Near-Duplicate Images", problem: "Multiple sources can contain repeated or transformed copies.", solution: "Review dataset samples and consider duplicate removal during preparation; no automated deduplication is claimed." }, { title: "Annotation Organization", problem: "Images and labels must remain correctly associated.", solution: "Use a consistent YOLO-compatible structure." }, { title: "Specialized Garbage Detection", problem: "General detection capabilities may not cover required garbage scenarios.", solution: "Prepare relevant custom data and explore fine-tuning." }, { title: "Selecting a YOLO Model", problem: "Release version alone does not guarantee better task performance.", solution: "Compare YOLOv8, YOLO11 and YOLO26 and select YOLO11 based on observed outputs." }, { title: "Iterative Improvement", problem: "Initial predictions did not consistently meet requirements.", solution: "Repeat dataset preparation, fine-tuning, analysis and evaluation." }],
  contributions: ["Researching datasets from public sources.", "Collecting pothole training images.", "Preparing and organizing custom datasets.", "Managing bounding-box annotation files.", "Reviewing dataset relevance and quality.", "Identifying duplicate concerns.", "Expanding the training dataset.", "Introducing relevant negative samples.", "Investigating incorrect pothole detections.", "Fine-tuning YOLO models.", "Comparing YOLOv8, YOLO11 and YOLO26 outputs.", "Participating in YOLO11 selection.", "Iteratively improving data and model behavior."],
  outcomes: ["Custom object detection training data preparation.", "Expanded dataset and organized annotations.", "False-positive problem identification.", "Relevant negative sample integration.", "Improved understanding of dataset quality.", "Comparative YOLO experimentation.", "YOLO11 selection based on observed detection quality.", "An iterative improvement approach."],
  limitations: ["Detection depends on dataset relevance and diversity.", "Road surfaces and environmental conditions affect results.", "Lighting, shadows and occlusion can affect predictions.", "False positives and false negatives remain possible.", "Model comparison depends on experimental conditions.", "Quantitative evaluation is required before broad performance claims.", "Production deployment and real-time monitoring require further validation."],
  future: ["Expand datasets and diversity.", "Automated duplicate review.", "Stronger annotation validation.", "Systematic hyperparameter tuning.", "Precision, recall, mAP and per-class evaluation.", "Hard-negative mining.", "Challenging-lighting evaluation.", "Video detection and tracking.", "Inference optimization and API deployment.", "Location-based hazard reporting.", "Model monitoring and continuous improvement."],
};
