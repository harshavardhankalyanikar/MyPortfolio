export type RoleKey = 'all' | 'ai' | 'fullstack' | 'sde' | 'ml';

export interface RoleProfile {
  key: RoleKey;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  focusSkills: string[];
  resumeTitle: string;
  resumeSubtitle: string;
  resumeLink: string;
  driveFolderLink: string;
  highlightedMetrics: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'ai' | 'fullstack' | 'ml';
  roles: RoleKey[];
  featured: boolean;
  repoUrl?: string;
  stack: string[];
  highlights: string[];
  impactBadge: string;
  architecture?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Oracle' | 'AWS' | 'Industry & Internships';
  credentialFile?: string;
  url: string;
  linkedinUrl?: string;
  skills: string[];
  badgeNote: string;
}

export interface LearningMilestone {
  period: string;
  phase: string;
  title: string;
  description: string;
  repos: { name: string; url: string }[];
  takeaways: string[];
}

export interface SkillGroup {
  category: string;
  roles: RoleKey[];
  items: string[];
}

export const PROFILE = {
  name: 'Harshavardhan Kalyanikar',
  initials: 'HK',
  email: 'harshavardhankalyanikar@gmail.com',
  phone: '+91 7093006980',
  location: 'Hyderabad / Ibrahimpatnam, India',
  githubUsername: 'harshavardhankalyanikar',
  githubUrl: 'https://github.com/harshavardhankalyanikar',
  avatarUrl: 'https://avatars.githubusercontent.com/u/229684630?v=4',
  linkedinUrl: 'https://www.linkedin.com/in/kalyanikar-harshavardhan-379632294/',
  driveFolderUrl: 'https://drive.google.com/drive/folders/1Bnf9_J2Cqn8TRHb9JWB9DY5bwA2qkqNN',
  resumes: {
    aidsDriveUrl: 'https://drive.google.com/file/d/1xiVbvnMZ8DxKdsl0Q_AVzIlZJPTV1EA3/view?usp=drive_link',
    seDriveUrl: 'https://drive.google.com/file/d/1LdjFaTx5QywH5C2my1sxAS_yxifIPKnZ/view?usp=drive_link',
  },
  education: [
    {
      institution: 'CVR College of Engineering, Ibrahimpatnam',
      degree: 'Bachelor of Technology (B.Tech.) in Artificial Intelligence and Machine Learning',
      period: '2023 – 2027',
      score: 'CGPA 8.83',
    },
    {
      institution: 'Narayana Jr College',
      degree: 'Intermediate / 12th Standard (MPC)',
      period: '2023',
      score: '98.4%',
    },
  ],
  experience: [
    {
      role: 'Data Science Intern',
      company: 'Celebal Technologies',
      mode: 'Remote',
      period: 'May 2026 – July 2026',
      duration: '8 Weeks',
      certificateUrl: 'https://drive.google.com/file/d/1Tv4ok_exH_vbwrclFlMYmUYlwrTDxleO/view?usp=drive_link',
      linkedinUrl:
        'https://www.linkedin.com/in/kalyanikar-harshavardhan-379632294/overlay/Position/2975260209/treasury/?profileId=ACoAAEdIyo0BrdbJ7SRRc9NFvUheGv2xX0NqweE',
      assignmentsRepo: 'https://github.com/harshavardhankalyanikar/CEI_Internship_Assignments',
      bullets: [
        'Completed an 8-week industry-oriented Data Science internship covering Python, Data Analytics, Exploratory Data Analysis (EDA), and Feature Engineering.',
        'Built and evaluated Machine Learning & Deep Learning architectures across ANN, CNN, RNN, LSTM, GRU, Bi-LSTM, and Transformers.',
        'Implemented Generative AI, Retrieval-Augmented Generation (RAG), LLM Evaluation, and Agentic AI workflows through practical assignments and real-world projects.',
      ],
      tags: ['Python', 'EDA', 'ML & DL', 'ANN/CNN/LSTM/GRU', 'Generative AI', 'RAG', 'LLM Eval', 'Agentic AI'],
    },
  ],
  highlights: {
    publicRepos: 60,
    contributionsLastYear: 199,
    activeCodingDays: 43,
    dsaSolved: '300+',
    certificationsCount: 9,
    cgpa: '8.83',
  },
};

export const ROLE_PROFILES: Record<RoleKey, RoleProfile> = {
  all: {
    key: 'all',
    label: 'All Roles',
    shortLabel: 'All',
    headline: 'AI Engineer · Full-Stack Developer · SDE · ML Engineer',
    summary:
      'Final-year B.Tech (AI & ML) undergraduate building end-to-end intelligent systems—combining grounded RAG & Agentic AI pipelines, React + FastAPI + PostgreSQL full-stack architecture, and production ML forecasting.',
    focusSkills: ['Python', 'FastAPI', 'React', 'PostgreSQL (Supabase)', 'LangChain & RAG', 'TensorFlow', 'Docker', 'DSA (300+)'],
    resumeTitle: 'Master Portfolio & Role Vault',
    resumeSubtitle: 'Switch roles above or open the Google Drive Resume & Certifications Vault',
    resumeLink: PROFILE.driveFolderUrl,
    driveFolderLink: PROFILE.driveFolderUrl,
    highlightedMetrics: [
      { label: 'Public GitHub Repos', value: '60' },
      { label: 'Yearly Contributions', value: '199' },
      { label: 'DSA Problems Solved', value: '300+' },
      { label: 'B.Tech CGPA', value: '8.83' },
    ],
  },
  ai: {
    key: 'ai',
    label: 'AI Engineer',
    shortLabel: 'AI Engineer',
    headline: 'AI Engineer — Grounded RAG, Agentic Systems & Voice AI',
    summary:
      'Designing hallucination-resistant Retrieval-Augmented Generation (FAISS + BM25 + Cross-Encoder re-ranking), multi-agent pipelines, and conversational voice/study agents powered by Groq, Claude, and LangChain.',
    focusSkills: ['LLMs & Prompt Engineering', 'RAG (FAISS + BM25)', 'Agentic AI', 'LangChain', 'Groq / Anthropic API', 'LLM Evaluation', 'FastAPI'],
    resumeTitle: 'AI Engineer & Data Science Resume',
    resumeSubtitle: 'Tailored for GenAI, RAG, Agentic AI & LLM Systems roles',
    resumeLink: PROFILE.resumes.aidsDriveUrl,
    driveFolderLink: PROFILE.driveFolderUrl,
    highlightedMetrics: [
      { label: 'AI & Agentic Flagships', value: '6+' },
      { label: 'RAG Stack', value: 'FAISS + BM25' },
      { label: 'Internship', value: 'Celebal Tech' },
      { label: 'Certifications', value: '9 Verified' },
    ],
  },
  fullstack: {
    key: 'fullstack',
    label: 'Full-Stack Developer',
    shortLabel: 'Full-Stack',
    headline: 'Full-Stack Developer — React, TypeScript, FastAPI, Node.js & PostgreSQL',
    summary:
      'Architecting secure, database-driven web platforms with React, TypeScript, FastAPI, Node.js/Express, JWT/Argon2id auth, Supabase PostgreSQL, Docker containerization, and real-time analytics dashboards.',
    focusSkills: ['React & TypeScript', 'FastAPI', 'Node.js & Express', 'PostgreSQL (Supabase)', 'JWT / Argon2id / bcrypt', 'Docker', 'REST & WebSockets'],
    resumeTitle: 'Full-Stack & Software Engineering Resume',
    resumeSubtitle: 'Tailored for React, FastAPI, Node.js & PostgreSQL full-stack roles',
    resumeLink: PROFILE.resumes.seDriveUrl,
    driveFolderLink: PROFILE.driveFolderUrl,
    highlightedMetrics: [
      { label: 'End-to-End Platforms', value: '6+' },
      { label: 'Automated Checks', value: '245 / 245' },
      { label: 'Databases', value: 'PostgreSQL · Mongo' },
      { label: 'Containerization', value: 'Docker' },
    ],
  },
  sde: {
    key: 'sde',
    label: 'SDE',
    shortLabel: 'SDE',
    headline: 'Software Development Engineer — Core CS, Distributed APIs & Testing',
    summary:
      'Strong foundation in Data Structures & Algorithms (300+ solved), OOP, DBMS, SQL/PL-SQL, and Computer Networks—applied to multi-tier systems, API gateways, automated test suites, and integer linear optimization.',
    focusSkills: ['DSA (300+ Solved)', 'Python · Java · C++ · TS', 'OOP & System Design', 'SQL & PL/SQL (Oracle)', 'API Gateways & RBAC', 'Automated Testing'],
    resumeTitle: 'Software Development Engineer (SDE) Resume',
    resumeSubtitle: 'Tailored for SDE, Backend & Systems Engineering roles',
    resumeLink: PROFILE.resumes.seDriveUrl,
    driveFolderLink: PROFILE.driveFolderUrl,
    highlightedMetrics: [
      { label: 'DSA Solved', value: '300+' },
      { label: 'Oracle SQL & Design', value: 'Certified' },
      { label: 'Test Suite Pass Rate', value: '245 / 245' },
      { label: 'B.Tech CGPA', value: '8.83' },
    ],
  },
  ml: {
    key: 'ml',
    label: 'ML / Data Science',
    shortLabel: 'ML Engineer',
    headline: 'ML & Data Science Engineer — Forecasting, Deep Learning & ETL',
    summary:
      'Building predictive analytics and forecasting systems using Scikit-learn, TensorFlow/Keras (ANN, CNN, RNN, LSTM, GRU), Anomaly Detection (Isolation Forest), Dimensionality Reduction (PCA/t-SNE), and automated ETL pipelines.',
    focusSkills: ['Scikit-learn', 'TensorFlow / Keras', 'LSTM / GRU / Transformers', 'ETL Pipelines', 'Random Forest & Ensembles', 'PCA / t-SNE / Isolation Forest'],
    resumeTitle: 'ML & Data Science Resume',
    resumeSubtitle: 'Tailored for Machine Learning, Deep Learning & Data Science roles',
    resumeLink: PROFILE.resumes.aidsDriveUrl,
    driveFolderLink: PROFILE.driveFolderUrl,
    highlightedMetrics: [
      { label: 'ML / DL Repositories', value: '35+' },
      { label: 'AWS ML Foundations', value: 'Credly Badge' },
      { label: 'Oracle Data Platform', value: '2025 Certified' },
      { label: 'Intermediate Score', value: '98.4%' },
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vidyuth-netra',
    title: 'Vidyuth Netra',
    subtitle: 'AI-Powered Smart Energy Management Platform',
    category: 'fullstack',
    roles: ['fullstack', 'sde', 'ai', 'ml'],
    featured: true,
    stack: ['React', 'FastAPI', 'Supabase (PostgreSQL)', 'JWT / bcrypt', 'TensorFlow (LSTM)', 'LangChain', 'Groq LLMs', 'Docker', 'SMTP'],
    impactBadge: 'Flagship Full-Stack + AI',
    architecture: 'React SPA → FastAPI REST + JWT/bcrypt → LSTM Forecaster + LangChain/Groq RAG → Supabase PostgreSQL & Storage (Dockerized)',
    highlights: [
      'Built a full-stack smart energy management platform using React and FastAPI for monitoring appliance-level consumption, costs, device status, monthly targets, and energy-saving recommendations.',
      'Implemented JWT/bcrypt authentication, LSTM-based energy consumption forecasting, and a LangChain RAG Chatbot powered by Groq LLMs for natural-language insights.',
      'Containerized the backend with Docker and integrated automated PDF/CSV reporting, Supabase Storage, SMTP alert notifications, and automated database seeding.',
    ],
  },
  {
    id: 'ai-tech-consultant',
    title: 'AI Tech Consultant',
    subtitle: 'Unified Knowledge Brain, Inbox Agent & 5-Agent Meeting-to-Scope System',
    category: 'ai',
    roles: ['ai', 'fullstack', 'sde'],
    featured: true,
    repoUrl: 'https://github.com/harshavardhankalyanikar/AI-Tech-Consultant',
    stack: ['Python (FastAPI)', 'Strict TypeScript', 'SQLite + FTS5', 'Hybrid RAG', '5-Agent Pipeline', 'Claude API & Vision', 'Docker'],
    impactBadge: 'Multi-Service Agentic Architecture',
    architecture: 'Unified TS UI (:3000) → Knowledge Brain (:8001) + TS Inbox Agent (:8002) + 5-Agent Meeting-to-Scope (:8003)',
    highlights: [
      'Architected one shared Knowledge Brain API (FastAPI + SQLite FTS5 hybrid RAG with citations) powering two downstream workflows behind a unified TypeScript web console.',
      'Built Task 2 Inbox Agent in strict TypeScript (Zod + node:sqlite) classifying 52 customer emails with safety locks, 20-streak autonomy, and human edit tracking.',
      'Engineered Task 3 Meeting-to-Scope as a 5-agent pipeline splitting transcripts, validating product feasibility, estimating Low/Likely/High hours, and diffing follow-ups.',
    ],
  },
  {
    id: 'focus-study-agent',
    title: 'FocusStudyAgent',
    subtitle: 'AI-Powered Multi-Tier Mobile Focus & Study Redirection System',
    category: 'fullstack',
    roles: ['sde', 'fullstack', 'ai'],
    featured: true,
    repoUrl: 'https://github.com/harshavardhankalyanikar/FocusStudyAgent',
    stack: ['Node.js + Express', 'FastAPI', 'SQLAlchemy 2.0', 'Argon2id + JWT', 'Kotlin (Android SDK 35)', 'APScheduler', 'Chart.js'],
    impactBadge: '245 / 245 Automated Checks Passing',
    architecture: 'Browser Dashboard → Express Gateway (:3000, Helmet/Rate-Limit) → FastAPI AI Core (:8000, 18 SQLite tables) ↔ Kotlin Android Companion',
    highlights: [
      'Designed a 4-tier productivity system with an Express API Gateway, FastAPI AI Core, 18 normalized SQLAlchemy 2.0 tables, and a Kotlin Android AccessibilityService companion.',
      'Implemented Argon2id + JWT token family rotation, single-use 6-digit device pairing codes, compound rule decision engine, and cognitive habit memory.',
      'Verified across 7 automated test suites (Frontend, Gateway, Python Backend, Android, Security, Integration) achieving 245 / 245 passing checks.',
    ],
  },
  {
    id: 'drivewise',
    title: 'DriveWise',
    subtitle: 'Metadata-Aware Automotive RAG Assistant',
    category: 'ai',
    roles: ['ai', 'ml', 'fullstack'],
    featured: true,
    repoUrl: 'https://github.com/harshavardhankalyanikar/Drivewise',
    stack: ['FastAPI', 'LangChain', 'FAISS', 'BM25', 'Cross-Encoder Re-ranking', 'Hugging Face', 'Groq LLM', 'Streamlit', 'Supabase'],
    impactBadge: 'Hallucination-Resistant Hybrid RAG',
    architecture: 'Brochure PDFs → Metadata Filter (Brand/Model/Trim) → Hybrid FAISS + BM25 → Cross-Encoder Rerank → Page-Cited Groq Answer',
    highlights: [
      'Engineered a metadata-aware RAG system retrieving exact specifications across car brands, models, and trims from automotive brochures.',
      'Combined dense FAISS vector search with sparse BM25 lexical matching and cross-encoder re-ranking to eliminate cross-variant confusion.',
      'Enforced strict brochure grounding with page-level source citations, confidence scoring, and explicit out-of-scope refusal.',
    ],
  },
  {
    id: 'edupulse',
    title: 'EduPulse',
    subtitle: 'AI Learning & Analytics Portal',
    category: 'ai',
    roles: ['ai', 'fullstack', 'sde'],
    featured: true,
    repoUrl: 'https://github.com/harshavardhankalyanikar/Ai-Learning-Analytics-Portal',
    stack: ['Streamlit', 'Groq LLM API', 'Prompt Engineering', 'Supabase (PostgreSQL)', 'Plotly', 'Custom CSS'],
    impactBadge: 'End-to-End EdTech AI Portal',
    architecture: 'Streamlit UI → Input Validation Layer → Groq LLM Content & Quiz Engine → Supabase PostgreSQL + Plotly Analytics',
    highlights: [
      'Integrated Groq LLM API with structured prompt engineering to generate personalized learning content and adaptive assessments.',
      'Developed secure backend authentication, PostgreSQL persistence, interactive Plotly analytics dashboards, automated exam evaluation, and certificate generation.',
      'Designed strict input and output validation workflows to improve platform reliability and output consistency.',
    ],
  },
  {
    id: 'cmdss',
    title: 'Smart Canteen Management DSS',
    subtitle: 'ML Demand Forecasting & Waste-Reduction Decision Support',
    category: 'ml',
    roles: ['ml', 'fullstack', 'ai'],
    featured: true,
    repoUrl: 'https://github.com/harshavardhankalyanikar/canteen-management-ml',
    stack: ['Python', 'Random Forest', 'Scikit-learn', 'Streamlit', 'MongoDB', 'EDA & Feature Engineering'],
    impactBadge: 'Predictive Analytics + Cloud App',
    highlights: [
      'Developed an ML-based demand forecasting pipeline using Random Forest to predict next-day food demand from historical sales, weather, and exam schedules.',
      'Deployed an interactive Streamlit dashboard backed by MongoDB so canteen operators can visualize demand trends and reduce food wastage.',
    ],
  },
  {
    id: 'railopt',
    title: 'RailOpt — Smart Railway Resource System',
    subtitle: 'ILP Optimization, O(n × p) Heuristic & ML Delay Predictor',
    category: 'ml',
    roles: ['sde', 'ml'],
    featured: false,
    repoUrl: 'https://github.com/harshavardhankalyanikar/SmartRailwayResourceSystem',
    stack: ['Python', 'PuLP (ILP)', 'Scikit-learn', 'NumPy', 'Pandas', 'Streamlit'],
    impactBadge: 'Operations Research + ML',
    highlights: [
      'Built conflict detection, an O(n × p) priority-sorted platform allocation heuristic handling 10,000+ trains in <1s, and an Integer Linear Program (PuLP).',
      'Added an ML delay predictor incorporating peak hours and seasonal monsoon variations across an 8-station synthetic network.',
    ],
  },
  {
    id: 'home-credit-voice',
    title: 'Home Credit LAP Voice Agent',
    subtitle: 'Multilingual AI Voice Qualification Agent (EN / HI / Hinglish)',
    category: 'ai',
    roles: ['ai'],
    featured: false,
    repoUrl: 'https://github.com/harshavardhankalyanikar/Home-Credit-Lap-Voice-Agent',
    stack: ['Retell AI', 'Prompt Engineering', 'Guardrail State Machine', 'Voice Evaluation'],
    impactBadge: 'Multilingual Voice AI',
    highlights: [
      'Built a production-style Retell AI voice agent qualifying existing Home Credit customers for pre-approved Loan Against Property up to ₹75 Lakhs.',
      'Handles out-of-order 7-point eligibility collection, English/Hindi/Hinglish comprehension, immediate disqualifiers, and strict anti-hallucination guardrails.',
    ],
  },
  {
    id: 'python-fullstack-social',
    title: 'Social Network Backend & Portal',
    subtitle: 'FastAPI + Supabase PostgreSQL + Streamlit Full-Stack App',
    category: 'fullstack',
    roles: ['fullstack', 'sde'],
    featured: false,
    repoUrl: 'https://github.com/harshavardhankalyanikar/PythonFullStackProject',
    stack: ['FastAPI', 'Supabase (PostgreSQL)', 'bcrypt', 'Streamlit', 'REST API'],
    impactBadge: 'Relational Backend',
    highlights: [
      'Implemented user registration, bcrypt password hashing, post creation, and relational commenting backed by normalized PostgreSQL tables with foreign keys.',
    ],
  },
  {
    id: 'smart-study-planner',
    title: 'Smart Study Planner (iomp-1)',
    subtitle: 'Multi-Page Student Productivity & Auth Platform',
    category: 'fullstack',
    roles: ['fullstack', 'sde'],
    featured: false,
    repoUrl: 'https://github.com/harshavardhankalyanikar/iomp-1',
    stack: ['Streamlit', 'Supabase Auth & DB', 'Python', 'Modular Page Loader'],
    impactBadge: 'Modular Web App',
    highlights: [
      'Created a multi-page study planning application with authenticated student sessions, dynamic page routing, and Supabase cloud persistence.',
    ],
  },
  {
    id: 'transformers-nmt',
    title: 'Transformers Neural Machine Translator',
    subtitle: 'Sequence-to-Sequence Transformer Model + Interactive App',
    category: 'ml',
    roles: ['ml', 'ai'],
    featured: false,
    repoUrl: 'https://github.com/harshavardhankalyanikar/Transformers',
    stack: ['TensorFlow / Keras', 'Transformers', 'Custom Tokenization', 'Streamlit'],
    impactBadge: 'Deep Learning NLP',
    highlights: [
      'Trained a custom Transformer translation model (`translator_model.keras`) with source/target vocabularies and deployed an interactive Streamlit inference interface.',
    ],
  },
  {
    id: 'currency-gdp',
    title: 'Currency Converter & Global GDP Analyzer',
    subtitle: 'Live Exchange Rates + Interactive SVG World Map',
    category: 'fullstack',
    roles: ['fullstack'],
    featured: false,
    repoUrl: 'https://github.com/harshavardhankalyanikar/Currency_Converter-Gdp_Growth_Display-Project',
    stack: ['HTML5', 'CSS3', 'ES6 JavaScript', 'Axios', 'Interactive SVG'],
    impactBadge: 'Pinned GitHub Project',
    highlights: [
      'Built a real-time 170+ currency converter using Axios API calls paired with a clickable SVG world map displaying country-level GDP growth data.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oracle-oci-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    category: 'Oracle',
    credentialFile: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate.pdf',
    url: 'https://drive.google.com/file/d/1kf5taZfGX8eJ2WB3M0XrJXOF4-4Anl8t/view?usp=drive_link',
    skills: ['Cloud Infrastructure', 'OCI Compute & Networking', 'IAM & Security', 'Cloud Architecture'],
    badgeNote: '2025 Certified',
  },
  {
    id: 'oracle-data-2025',
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    category: 'Oracle',
    credentialFile: 'Oracle Data Platform 2025 Certified Foundations Associate.pdf',
    url: 'https://drive.google.com/file/d/1opu5gVswToxJ7pIbBNQuhaF9hqfcxvFO/view?usp=drive_link',
    skills: ['Oracle Data Platform', 'Data Management', 'Autonomous DB', 'Analytics Foundations'],
    badgeNote: '2025 Certified',
  },
  {
    id: 'oracle-applied-db',
    title: 'Applied Database Systems using Oracle AI Database',
    issuer: 'Oracle',
    category: 'Oracle',
    credentialFile: 'Applied Database Systems using Oracle AI Database',
    url: 'https://drive.google.com/file/d/18jN-vPVM1i_0xvHFiYbahEBrsLgqG4cZ/view?usp=drive_link',
    skills: ['Oracle AI Database', 'Vector & AI Workloads', 'Applied DBMS', 'Enterprise SQL'],
    badgeNote: 'AI Database',
  },
  {
    id: 'oracle-sql',
    title: 'Oracle Database Programming with SQL',
    issuer: 'Oracle Academy',
    category: 'Oracle',
    credentialFile: 'DP_23B81A6683.pdf',
    url: 'https://drive.google.com/file/d/1-BTUhze50_b-0vkISAqwB2e5IMlZ4zG0/view?usp=drive_link',
    skills: ['SQL', 'Complex Joins & Subqueries', 'PL/SQL', 'Query Optimization'],
    badgeNote: 'Oracle Certified',
  },
  {
    id: 'oracle-db-design',
    title: 'Oracle Database Design',
    issuer: 'Oracle Academy',
    category: 'Oracle',
    credentialFile: 'DD_23B81A6683.pdf',
    url: 'https://drive.google.com/file/d/1YcEI_QbyQmQJ-ddrgW2Gf1X9p9Or_c5I/view?usp=drive_link',
    skills: ['ER Modeling', 'Normalization', 'Relational Schema Design', 'Constraints'],
    badgeNote: 'Oracle Certified',
  },
  {
    id: 'aws-ml-foundations',
    title: 'AWS Academy Graduate — Machine Learning Foundations',
    issuer: 'Amazon Web Services (Credly)',
    category: 'AWS',
    url: 'https://www.credly.com/badges/54c666c7-d1de-43c7-8566-7fe5a95b1a4a/linked_in_profile',
    skills: ['Supervised & Unsupervised ML', 'Feature Engineering', 'Model Evaluation', 'AWS ML Services'],
    badgeNote: 'Verified Credly Badge',
  },
  {
    id: 'celebal-internship',
    title: 'Data Science Internship Completion Certification',
    issuer: 'Celebal Technologies',
    category: 'Industry & Internships',
    credentialFile: 'Celebal Internship Completion Certification',
    url: 'https://drive.google.com/file/d/1Tv4ok_exH_vbwrclFlMYmUYlwrTDxleO/view?usp=drive_link',
    linkedinUrl:
      'https://www.linkedin.com/in/kalyanikar-harshavardhan-379632294/overlay/Position/2975260209/treasury/?profileId=ACoAAEdIyo0BrdbJ7SRRc9NFvUheGv2xX0NqweE',
    skills: ['Python', 'EDA', 'Machine Learning', 'Deep Learning', 'Generative AI & RAG', 'Agentic AI'],
    badgeNote: '8-Week Industry Internship',
  },
  {
    id: 'aiml-virtual-internship',
    title: 'AI / ML Virtual Internship Certification',
    issuer: 'Virtual Internship Program',
    category: 'Industry & Internships',
    credentialFile: 'AI/ML Virtual internship certification',
    url: 'https://drive.google.com/file/d/1JhS-7Y7moe65T0L2ZHnB6_Ocf63S0_OO/view?usp=drive_link',
    linkedinUrl:
      'https://www.linkedin.com/in/kalyanikar-harshavardhan-379632294/overlay/Certifications/688162595/treasury/?profileId=ACoAAEdIyo0BrdbJ7SRRc9NFvUheGv2xX0NqweE',
    skills: ['Applied AI', 'Machine Learning', 'Model Training', 'Data Preprocessing'],
    badgeNote: 'Verified Credential',
  },
  {
    id: 'tekworks-aids',
    title: 'Tekworks AI & Data Science Program Completion',
    issuer: 'Tekworks',
    category: 'Industry & Internships',
    credentialFile: 'Tekworks_AIDS_completion.pdf',
    url: 'https://drive.google.com/file/d/1wx8fih_jHHFTTm5y588XGAc6QTznb_Gb/view?usp=drive_link',
    skills: ['Artificial Intelligence', 'Data Science', 'Python Analytics', 'Applied Modeling'],
    badgeNote: 'Program Completion',
  },
];

export const LEARNING_MILESTONES: LearningMilestone[] = [
  {
    period: 'Sep – Oct 2025',
    phase: 'Phase 01 · Foundations & Full-Stack Basics',
    title: 'Python Full-Stack, Relational DBs & Interactive Web APIs',
    description:
      'Started GitHub journey building relational backends with FastAPI + Supabase + bcrypt, NumPy/Pandas/Matplotlib/Seaborn notebooks, and API-driven web apps.',
    repos: [
      { name: 'FullStackDataScientist', url: 'https://github.com/harshavardhankalyanikar/FullStackDataScientist' },
      { name: 'PythonFullStackProject', url: 'https://github.com/harshavardhankalyanikar/PythonFullStackProject' },
      { name: 'Data-Analysis', url: 'https://github.com/harshavardhankalyanikar/Data-Analysis' },
      {
        name: 'Currency_Converter-Gdp_Growth',
        url: 'https://github.com/harshavardhankalyanikar/Currency_Converter-Gdp_Growth_Display-Project',
      },
    ],
    takeaways: ['PostgreSQL schema design & bcrypt auth', 'EDA with Pandas/Seaborn', 'Live REST API integration with Axios & SVG'],
  },
  {
    period: 'Dec 2025',
    phase: 'Phase 02 · Data Engineering & ETL Pipelines',
    title: 'Automated Ingestion from Live & NASA APIs',
    description:
      'Designed modular ETL pipelines extracting structured JSON from live external endpoints and NASA APIs, transforming payloads, and loading clean analytical datasets.',
    repos: [
      { name: 'ETL-Project', url: 'https://github.com/harshavardhankalyanikar/ETL-Project' },
      { name: 'ETL-LIVEAPI', url: 'https://github.com/harshavardhankalyanikar/ETL-LIVEAPI' },
      { name: 'ETL-NASAapi', url: 'https://github.com/harshavardhankalyanikar/ETL-NASAapi' },
      { name: 'Machine_Learning', url: 'https://github.com/harshavardhankalyanikar/Machine_Learning' },
    ],
    takeaways: ['API extraction & schema normalization', 'Automated ETL scheduling patterns', 'Supervised ML foundations'],
  },
  {
    period: 'Jan – Apr 2026',
    phase: 'Phase 03 · Classical ML, Optimization & Deployed Apps',
    title: 'Algorithms from Scratch to Production Streamlit + MongoDB/Supabase Apps',
    description:
      'Implemented regression, classification, clustering, and anomaly detection, then shipped Smart Railway Resource Optimization (ILP + Heuristic), EduPulse, and Smart Canteen DSS.',
    repos: [
      { name: 'SmartRailwayResourceSystem', url: 'https://github.com/harshavardhankalyanikar/SmartRailwayResourceSystem' },
      { name: 'Ai-Learning-Analytics-Portal', url: 'https://github.com/harshavardhankalyanikar/Ai-Learning-Analytics-Portal' },
      { name: 'canteen-management-ml', url: 'https://github.com/harshavardhankalyanikar/canteen-management-ml' },
      { name: 'iomp-1 (Smart Study Planner)', url: 'https://github.com/harshavardhankalyanikar/iomp-1' },
      { name: 'ML_Soil_Pollution', url: 'https://github.com/harshavardhankalyanikar/ML_Soil_Pollution' },
    ],
    takeaways: ['ILP (PuLP) + O(n×p) scheduling', 'Random Forest forecasting + MongoDB', 'Groq LLM prompt pipelines + Plotly'],
  },
  {
    period: 'May – Jul 2026',
    phase: 'Phase 04 · Celebal Internship, Deep Learning & Hybrid RAG',
    title: 'Deep Learning Architectures, Unsupervised ML & DriveWise Hybrid RAG',
    description:
      'Peak coding sprint during the Celebal Technologies Data Science Internship—mastering ANN, CNN, RNN, LSTM, GRU, Bi-LSTM, Transformers, Isolation Forest, PCA/t-SNE, and hybrid RAG.',
    repos: [
      { name: 'CEI_Internship_Assignments', url: 'https://github.com/harshavardhankalyanikar/CEI_Internship_Assignments' },
      { name: 'Drivewise', url: 'https://github.com/harshavardhankalyanikar/Drivewise' },
      { name: 'Transformers', url: 'https://github.com/harshavardhankalyanikar/Transformers' },
      { name: 'Sentiment-LSTM', url: 'https://github.com/harshavardhankalyanikar/Sentiment-LSTM' },
      { name: 'Isoforest', url: 'https://github.com/harshavardhankalyanikar/Isoforest' },
      { name: 'tSNEpro', url: 'https://github.com/harshavardhankalyanikar/tSNEpro' },
    ],
    takeaways: ['FAISS + BM25 + Cross-Encoder reranking', 'PCA & t-SNE manifold clustering', 'Sequence models (LSTM, GRU, Transformers)'],
  },
  {
    period: 'Sep – Dec 2026',
    phase: 'Phase 05 · Production Agentic AI & Multi-Tier SDE Systems',
    title: 'Voice Agents, Multi-Service AI Platforms & 245-Test Full-Stack Systems',
    description:
      'Built production-grade multi-tier systems combining React/TypeScript, Express Gateways, FastAPI AI cores, Android Kotlin services, multi-agent pipelines, and Retell Voice AI.',
    repos: [
      { name: 'FocusStudyAgent', url: 'https://github.com/harshavardhankalyanikar/FocusStudyAgent' },
      { name: 'AI-Tech-Consultant', url: 'https://github.com/harshavardhankalyanikar/AI-Tech-Consultant' },
      { name: 'Home-Credit-Lap-Voice-Agent', url: 'https://github.com/harshavardhankalyanikar/Home-Credit-Lap-Voice-Agent' },
    ],
    takeaways: ['Argon2id + JWT family rotation', '5-agent meeting-to-scope + FTS5 RAG', '245/245 multi-layer automated test verification'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    roles: ['all', 'ai', 'fullstack', 'sde', 'ml'],
    items: ['Python (Proficient)', 'JavaScript / TypeScript', 'Java', 'C', 'C++', 'SQL / PL/SQL', 'Kotlin (Android)'],
  },
  {
    category: 'AI, LLMs & Agents',
    roles: ['all', 'ai', 'ml'],
    items: ['LLMs & Prompt Engineering', 'RAG (FAISS + BM25 + Reranking)', 'LangChain', 'Agentic AI & Multi-Agent Pipelines', 'Groq & Claude APIs', 'Transformers', 'LLM Evaluation', 'Retell Voice AI'],
  },
  {
    category: 'Machine Learning & Deep Learning',
    roles: ['all', 'ml', 'ai'],
    items: ['Scikit-learn', 'TensorFlow / Keras', 'ANN, CNN, RNN, LSTM, GRU, Bi-LSTM', 'Random Forest & Boosting', 'Isolation Forest', 'PCA & t-SNE', 'EDA & Feature Engineering', 'PuLP (ILP)'],
  },
  {
    category: 'Backend, APIs & Security',
    roles: ['all', 'fullstack', 'sde', 'ai'],
    items: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'JWT & Token Rotation', 'Argon2id / bcrypt', 'APScheduler'],
  },
  {
    category: 'Frontend & Visualization',
    roles: ['all', 'fullstack', 'ml'],
    items: ['React', 'HTML5 & CSS3', 'Streamlit', 'Plotly', 'Chart.js', 'Interactive SVG'],
  },
  {
    category: 'Data Engineering & Databases',
    roles: ['all', 'fullstack', 'sde', 'ml'],
    items: ['PostgreSQL (Supabase)', 'Oracle AI Database', 'MySQL', 'MongoDB', 'SQLite + FTS5', 'Firebase', 'ETL Pipelines'],
  },
  {
    category: 'DevOps, Tools & Core CS',
    roles: ['all', 'sde', 'fullstack', 'ai'],
    items: ['Docker & Compose', 'Git & GitHub', 'Data Structures & Algorithms (300+)', 'OOP', 'DBMS', 'Computer Networks', 'Pytest & Automated Testing'],
  },
];
