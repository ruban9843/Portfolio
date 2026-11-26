export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'NL2SQL' | 'RAG' | 'Voice Agents';
  year: string;
  summary: string;
  architecture: string[];
  impact: string;
  stack: string[];
  githubUrl: string;
}

export interface SkillGroup {
  id: string;
  category: 'Generative AI' | 'Full-Stack' | 'AI / ML & Data' | 'Cloud & Databases';
  label: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Ruban M',
  shortBrand: 'Ruban M',
  role: 'Software Engineer · Generative AI · Agentic AI',
  location: 'Coimbatore, Tamil Nadu',
  phone: '+91 99949 99845',
  email: 'ruban984301@gmail.com',
  githubUrl: 'https://github.com/ruban9843',
  githubHandle: 'github.com/ruban9843',
  linkedinUrl: 'https://www.linkedin.com/in/ruban9843',
  portraitSrc: '/assets/aistudio/Image_58c736f4.jpg',
  resumePdfSrc: '/assets/aistudio/ruban_1__1__2_98fcac28.pdf',
  resumeDownloadUrl: '/api/resume?download=1',
  resumePreviewImageSrc: '/assets/aistudio/ruban_resume_page_1.png',
  heroHeading: 'Built for the curious',
  heroKicker: 'Ruban M · Software & Generative AI Engineer',
  heroSubtitle:
    'Software Engineer at Adamsbridge building full-stack MEAN platforms, RAG pipelines, NL2SQL engines, and agentic AI workflows.',
  professionalSummary:
    'Software Engineer with hands-on experience building production full-stack applications and Generative AI systems. Currently working at Adamsbridge on MEAN-stack platforms using Angular, TypeScript, Node.js, Express.js, and MongoDB while integrating LLMs, AI agents, tool calling, and agentic workflows. Previously engineered RAG pipelines, NL2SQL query systems, vector search, and MCP-based automation at Greenbotz AI.',
  education: {
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    institution: 'Suguna College of Engineering, Coimbatore',
    period: '2022 – 2026',
    cgpa: '7.8',
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'adamsbridge',
    role: 'Software Developer',
    company: 'Adamsbridge',
    location: 'Coimbatore',
    period: '2026 – Present',
    summary:
      'Full-stack engineering across Angular, Node.js, and MongoDB with embedded LLM agents and automated business workflows.',
    highlights: [
      'Develop and maintain full-stack applications using Angular, TypeScript, Node.js, Express.js, and MongoDB.',
      'Build reusable Angular components, REST API integrations, authentication workflows, forms, dashboards, and data-driven interfaces.',
      'Integrate Generative AI, LLM APIs, AI agents, tool calling, and agentic workflows directly into production software applications.',
      'Work end-to-end across frontend, backend, database, and AI layers to deliver cohesive product workflows.',
    ],
    stack: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'AI Agents', 'Tool Calling'],
  },
  {
    id: 'greenbotz',
    role: 'Generative AI Engineer Intern',
    company: 'Greenbotz AI',
    location: 'Coimbatore',
    period: 'Oct 2025 – Dec 2025',
    summary:
      'Designed and shipped Python-based LLM applications spanning vector retrieval, natural-language SQL, and MCP agent orchestration.',
    highlights: [
      'Developed LLM-powered applications using Python, Flask/FastAPI, and modern LLM APIs.',
      'Built RAG pipelines using FAISS and ChromaDB covering document parsing, chunking, embeddings, retrieval, and conversational context.',
      'Engineered an NL2SQL system combining schema retrieval, embeddings, LLM-based SQL generation, query validation, and PostgreSQL execution.',
      'Implemented AI agents, tool calling, and MCP-based workflows for research automation and structured database interaction.',
    ],
    stack: ['Python', 'FastAPI', 'Flask', 'FAISS', 'ChromaDB', 'PostgreSQL', 'MCP'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'enterprise-sql-chatbot',
    title: 'Enterprise SQL Chatbot (NL2SQL)',
    category: 'NL2SQL',
    year: '2025',
    summary:
      'LLM-powered natural-language analytics engine that converts business questions into validated, executable PostgreSQL queries.',
    architecture: [
      'Indexes relational database schemas into dense vector embeddings via FAISS for fast table and column retrieval.',
      'Injects pruned schema context into structured LLM prompts to minimize hallucinated joins and dialect mismatches.',
      'Runs deterministic SQL syntax and safety validation prior to executing read-only queries against PostgreSQL.',
    ],
    impact: 'Eliminates manual SQL bottlenecks for non-technical stakeholders while enforcing strict query guardrails.',
    stack: ['Python', 'LLM APIs', 'FAISS', 'Embeddings', 'PostgreSQL', 'FastAPI'],
    githubUrl: 'https://github.com/ruban9843',
  },
  {
    id: 'notebooklm-rag-platform',
    title: 'NotebookLM-Style RAG Platform',
    category: 'RAG',
    year: '2025',
    summary:
      'Multi-document question answering workspace featuring intelligent ingestion, semantic retrieval, and persistent conversational memory.',
    architecture: [
      'Parses heterogeneous documents into overlapping semantic chunks optimized for dense retrieval precision.',
      'Computes embeddings and indexes passages in vector stores (FAISS / ChromaDB) for low-latency cross-document search.',
      'Maintains multi-turn conversational context so follow-up questions resolve grounded citations accurately.',
    ],
    impact: 'Transforms dense technical repositories and PDFs into an interactive, citation-grounded research notebook.',
    stack: ['Python', 'RAG', 'ChromaDB', 'FAISS', 'Embeddings', 'FastAPI'],
    githubUrl: 'https://github.com/ruban9843',
  },
  {
    id: 'ai-medical-voice-agent',
    title: 'AI Medical Voice Agent',
    category: 'Voice Agents',
    year: '2026',
    summary:
      'Real-time voice-driven AI assistant uniting speech-to-text transcription, LLM clinical reasoning, agent routing, and tool execution.',
    architecture: [
      'Captures spoken patient or practitioner queries through low-latency speech-to-text transcription.',
      'Routes intent across specialized reasoning agents capable of invoking structured external tools.',
      'Synthesizes clear, context-aware responses designed for natural hands-free conversational flow.',
    ],
    impact: 'Demonstrates end-to-end multimodal agentic orchestration from voice capture to tool-grounded responses.',
    stack: ['Python', 'Speech-to-Text', 'Agent Routing', 'Tool Calling', 'LLM Reasoning'],
    githubUrl: 'https://github.com/ruban9843',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'genai',
    category: 'Generative AI',
    label: 'Generative & Agentic AI',
    items: [
      'LLMs',
      'LLM APIs',
      'Prompt Engineering',
      'RAG',
      'AI Agents',
      'Agentic AI',
      'Tool Calling',
      'Function Calling',
      'MCP',
    ],
  },
  {
    id: 'fullstack',
    category: 'Full-Stack',
    label: 'Languages, Frontend & Backend',
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'SQL',
      'Angular',
      'Angular Material',
      'HTML & CSS / SCSS',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'FastAPI',
      'Flask',
      'REST APIs',
    ],
  },
  {
    id: 'aiml',
    category: 'AI / ML & Data',
    label: 'AI, Retrieval & Machine Learning',
    items: [
      'Embeddings',
      'Vector Search',
      'Semantic Search',
      'FAISS',
      'ChromaDB',
      'NLP',
      'NumPy',
      'Pandas',
      'Scikit-learn',
    ],
  },
  {
    id: 'cloud',
    category: 'Cloud & Databases',
    label: 'Databases, Infrastructure & Cloud',
    items: [
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Git & GitHub',
      'Docker',
      'AWS',
      'Google Cloud',
      'Oracle Cloud',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { id: 'oracle-ai', title: 'Oracle AI Foundation', issuer: 'Oracle' },
  { id: 'aws-prompt', title: 'AWS Foundations of Prompt Engineering', issuer: 'Amazon Web Services' },
  {
    id: 'gcp-vertex',
    title: 'Responsible AI & Vertex AI Prompt Design',
    issuer: 'Google Cloud',
  },
  { id: 'hackerrank', title: 'Software Engineer Intern Certification', issuer: 'HackerRank' },
  {
    id: 'forage',
    title: 'Software Engineering Virtual Experience',
    issuer: 'Forage',
  },
];

export type SkillCategoryFilter = 'All' | SkillGroup['category'];
export type ProjectCategoryFilter = 'All' | ProjectItem['category'];

export function filterSkillGroups(
  groups: SkillGroup[],
  category: SkillCategoryFilter
): SkillGroup[] {
  if (category === 'All') return groups;
  return groups.filter((group) => group.category === category);
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategoryFilter
): ProjectItem[] {
  if (category === 'All') return projects;
  return projects.filter((project) => project.category === category);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(rawEmail: string): { valid: boolean; error?: string } {
  const trimmed = rawEmail.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const emailCheck = validateEmail(input.email);
  if (!emailCheck.valid) {
    errors.email = emailCheck.error;
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
