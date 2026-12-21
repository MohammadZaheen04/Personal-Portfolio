// Portfolio Data — Mohammad Zaheen

export const personalInfo = {
    name: "Mohammad Zaheen",
    title: "Full-Stack Developer",
    tagline: "I build software people can actually use.",
    bio: "Full-stack developer working with React, Next.js, Node.js, PostgreSQL and AI. I like taking products from an idea to a deployed application.",
    email: "mdzaheenattari@gmail.com",
    social: {
        github: "https://github.com/Zaheen06",
        linkedin: "https://linkedin.com/in/Mohammad-Zaheen",
        twitter: "https://twitter.com/Mohammad-Zaheen",
    },
    imagePath: "/my_photo.jpg",
    techPills: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "AI"],
};

// ─── About ────────────────────────────────────────────────────────────────────
export const about = {
    bio: "I'm a Computer Science graduate who enjoys building web applications from the ground up. I've worked across frontend, backend, databases and AI integrations, and I've spent the last year building and shipping projects during internships and professional work. Most of my recent work has been with React, Next.js, Node.js, PostgreSQL and AI APIs.",
    education: {
        degree: "B.E. Computer Science",
        institution: "SGBIT",
        year: "2026",
        cgpa: "8.06",
    },
    location: "Bengaluru",
};

// ─── Experience ───────────────────────────────────────────────────────────────
export interface ExperienceItem {
    role: string;
    company: string;
    location: string;
    period: string;
    bullets: string[];
    type: 'full-time' | 'internship';
}

export const experience: ExperienceItem[] = [
    {
        role: "Full-Stack Developer",
        company: "Edutainer",
        location: "Bengaluru",
        period: "2026 — Present",
        type: "full-time",
        bullets: [
            "Building and maintaining full-stack web features using React, Next.js and Node.js",
            "Integrating AI APIs into product workflows for content generation and automation",
            "Shipping end-to-end features from database schema to deployed UI",
        ],
    },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skillGroups = [
    {
        label: "Frontend",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
        label: "Backend",
        skills: ["Node.js", "Express", "REST APIs", "WebSockets"],
    },
    {
        label: "Database",
        skills: ["PostgreSQL", "Supabase", "MySQL", "Prisma"],
    },
    {
        label: "AI",
        skills: ["Gemini API", "LLM APIs", "Prompt engineering", "AI categorization"],
    },
    {
        label: "Tools",
        skills: ["Git", "Docker", "Vercel", "Performance auditing"],
    },
];

// ─── Legacy skill categories (kept for backward compat if needed) ─────────────
export interface SkillItem {
    name: string;
    level: 'Advanced' | 'Intermediate' | 'Learning';
    evidence: string;
    projects?: string[];
}

export interface SkillCategory {
    name: string;
    description: string;
    skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
    {
        name: "Frontend Engineering",
        description: "Accessible, responsive web applications built for speed and type-safety",
        skills: [
            { name: "React", level: "Advanced", evidence: "Core UI library for 5 production web apps", projects: ["Expense Guru", "QuizNest", "ResumePilot"] },
            { name: "Next.js (App Router)", level: "Advanced", evidence: "Server Components, API routes, and SSR pipelines", projects: ["Expense Guru", "QuizNest", "Roadside Rescue"] },
            { name: "TypeScript", level: "Intermediate", evidence: "Strict typing across client and server boundaries", projects: ["QuizNest", "Expense Guru"] },
            { name: "Tailwind CSS", level: "Advanced", evidence: "Custom design systems and zero-runtime CSS tokens", projects: ["All Projects"] },
        ],
    },
    {
        name: "Backend & APIs",
        description: "Structured REST endpoints, real-time messaging, and server logic",
        skills: [
            { name: "Node.js & Express", level: "Intermediate", evidence: "Backend microservices and custom route handlers", projects: ["Roadside Rescue", "QuizNest"] },
            { name: "RESTful API Design", level: "Advanced", evidence: "Clean contract design, rate-limiting, and error schemas", projects: ["Expense Guru", "Roadside Rescue"] },
            { name: "WebSockets & Realtime", level: "Intermediate", evidence: "Bi-directional event channels for dispatch tracking", projects: ["Roadside Rescue"] },
            { name: "Authentication", level: "Intermediate", evidence: "OAuth flows, JWT tokens, and Supabase Auth", projects: ["Expense Guru", "QuizNest"] },
        ],
    },
    {
        name: "Database & Storage",
        description: "Relational schema modeling, index optimization, and persistence",
        skills: [
            { name: "PostgreSQL", level: "Intermediate", evidence: "Relational modeling, indexing, and complex queries", projects: ["Expense Guru", "QuizNest", "Roadside Rescue"] },
            { name: "Supabase", level: "Advanced", evidence: "Row Level Security, Postgres functions, and real-time triggers", projects: ["Roadside Rescue", "ResumePilot"] },
            { name: "MongoDB", level: "Intermediate", evidence: "Document storage and aggregation pipelines", projects: ["MERN Architecture"] },
            { name: "Prisma ORM", level: "Intermediate", evidence: "Type-safe database migrations and client generation", projects: ["Internal Services"] },
        ],
    },
    {
        name: "AI & LLM Integration",
        description: "Practical generative model pipelines and structured data extraction",
        skills: [
            { name: "Gemini 1.5 Pro / Flash", level: "Advanced", evidence: "Structured JSON schema output and multimodal prompts", projects: ["Expense Guru", "QuizNest"] },
            { name: "Document Parsing (PDF/OCR)", level: "Intermediate", evidence: "Chunking and extracting structured quiz questions from PDFs", projects: ["QuizNest"] },
            { name: "Prompt Engineering", level: "Advanced", evidence: "Zero-shot and few-shot formatting for consistent evaluation", projects: ["Expense Guru", "ResumePilot"] },
            { name: "AI Categorization", level: "Advanced", evidence: "Deterministic rule-hybrid matching for expense items", projects: ["Expense Guru"] },
        ],
    },
    {
        name: "DevOps & Cloud",
        description: "Modern deployment pipelines, containerization, and monitoring",
        skills: [
            { name: "Git & GitHub CI", level: "Advanced", evidence: "Branch protection, automated linting, and semantic versioning", projects: ["All Repositories"] },
            { name: "Vercel Deployment", level: "Advanced", evidence: "Edge networks, preview deployments, and analytics", projects: ["Expense Guru", "QuizNest", "Roadside Rescue"] },
            { name: "Docker", level: "Learning", evidence: "Local development containerization and Dockerfile setup", projects: ["Microservice Builds"] },
            { name: "Performance Auditing", level: "Intermediate", evidence: "Lighthouse mobile optimization and Web Vitals analysis", projects: ["Portfolio", "Infinity Group"] },
        ],
    },
    {
        name: "Architecture & Systems",
        description: "End-to-end product design, state management, and UX architecture",
        skills: [
            { name: "State Management", level: "Advanced", evidence: "React hooks, URL state sync, and contextual stores", projects: ["ResumePilot", "QuizNest"] },
            { name: "ATS Parsing Engines", level: "Intermediate", evidence: "Keyword density analysis and template compliance", projects: ["ResumePilot"] },
            { name: "Geo-Location Dispatch", level: "Intermediate", evidence: "Haversine distance algorithms and live coordinate updates", projects: ["Roadside Rescue"] },
            { name: "PHP / Legacy Modernization", level: "Intermediate", evidence: "Custom CMS maintenance and secure database integration", projects: ["Infinity Group"] },
        ],
    },
];

export const currentlyExploring = ["Vector Embeddings (pgvector)", "Local LLM Inference"];

// ─── Projects ─────────────────────────────────────────────────────────────────
export interface Project {
    id: number;
    title: string;
    tagline: string;
    description: string;
    problem: string;
    solution: string;
    // Honest impact — no unverifiable metrics
    impact: string;
    impactMetric: string;
    impactLabel: string;
    technologies: string[];
    demoUrl: string;
    githubUrl: string;
    imageUrl: string;
    featured: boolean; // replaces isCaseStudy
    isCaseStudy: boolean;
    category: string;
    // Architecture summary for case studies
    architecture?: string[];
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Roadside Rescue",
        tagline: "Real-time mechanic dispatch platform",
        description: "A geolocation-aware dispatch system connecting stranded drivers with the nearest verified mechanics and towing services.",
        problem: "Drivers experiencing breakdowns faced long delays due to manual phone dispatch and poor location coordination between drivers and mechanics.",
        solution: "Built a geolocation dispatch pipeline with real-time coordinate streaming, automated distance matching using Haversine algorithm, and live driver-to-provider status updates over WebSockets.",
        impact: "Live customer & mechanic tracking with Socket.IO",
        impactMetric: "Real-time",
        impactLabel: "Customer & mechanic tracking",
        technologies: ["Next.js", "Supabase Realtime", "Leaflet Maps", "Node.js", "PostgreSQL", "WebSockets"],
        demoUrl: "https://roadside-rescue.vercel.app",
        githubUrl: "https://github.com/Zaheen06/Roadside-Rescue",
        imageUrl: "/projects/roadside-rescue.png",
        featured: true,
        isCaseStudy: true,
        category: "Real-time Systems",
        architecture: ["Next.js", "Supabase Realtime", "PostgreSQL", "WebSockets", "Leaflet Maps"],
    },
    {
        id: 2,
        title: "QuizNest",
        tagline: "AI-powered document-to-quiz generation",
        description: "Generative AI assessment tool that parses academic notes and PDFs into structured, auto-evaluated practice exams.",
        problem: "Educators and self-directed students spend hours manually writing test questions from study material.",
        solution: "Built a document parsing pipeline with Gemini API and structured JSON schemas to extract key concepts and generate multiple-choice tests from raw PDF uploads.",
        impact: "AI-generated quizzes from PDFs",
        impactMetric: "AI-generated",
        impactLabel: "Quizzes from PDFs",
        technologies: ["Next.js", "Gemini 1.5 API", "PDF.js", "Tailwind CSS", "Supabase"],
        demoUrl: "https://ai-quiz-maker-sigma.vercel.app",
        githubUrl: "https://github.com/Zaheen06/QuizNest",
        imageUrl: "/projects/quiznest.png",
        featured: true,
        isCaseStudy: true,
        category: "AI Education Tool",
        architecture: ["Next.js", "Gemini API", "PDF.js", "Supabase", "PostgreSQL"],
    },
    {
        id: 3,
        title: "Expense Guru",
        tagline: "AI-powered transaction categorization",
        description: "Personal finance tracking platform using LLM classification to auto-categorize spending and project monthly savings.",
        problem: "Manual expense logging suffers from high user dropout because entering and tagging receipts manually is friction-heavy.",
        solution: "Integrated Gemini 1.5 with deterministic financial rule fallbacks to categorize unstructured expense memos into standard ledger categories with zero manual tagging.",
        impact: "AI-powered transaction categorization",
        impactMetric: "Zero",
        impactLabel: "Manual tagging required",
        technologies: ["Next.js", "Gemini 1.5 Pro", "PostgreSQL", "Supabase Auth", "Chart.js"],
        demoUrl: "https://ai-spend-guru.vercel.app",
        githubUrl: "https://github.com/Zaheen06/Expense-Guru",
        imageUrl: "/projects/expense-guru.png",
        featured: true,
        isCaseStudy: false,
        category: "Fintech",
        architecture: ["Next.js", "Gemini API", "PostgreSQL", "Supabase Auth", "Chart.js"],
    },
    {
        id: 4,
        title: "ResumePilot",
        tagline: "AI-assisted resume generation",
        description: "Resume generator with built-in ATS keyword density analysis and layout compliance checks.",
        problem: "Qualified candidates frequently get rejected by automated applicant tracking filters due to non-parseable multi-column layouts.",
        solution: "Engineered a single-column ATS parser and structured resume builder with live keyword gap analysis and direct PDF export.",
        impact: "AI-assisted resume generation",
        impactMetric: "ATS-safe",
        impactLabel: "Single-column output",
        technologies: ["React", "ATS Parser", "Tailwind CSS", "PDF Generation", "PostgreSQL"],
        demoUrl: "https://resume-pilot-six.vercel.app",
        githubUrl: "https://github.com/Zaheen06/ResumePilot",
        imageUrl: "/projects/resumepilot.png",
        featured: false,
        isCaseStudy: false,
        category: "Productivity",
    },
    {
        id: 5,
        title: "Infinity Group",
        tagline: "Client website redesign",
        description: "Production web platform and content management system for an infrastructure enterprise.",
        problem: "The client had no digital presence for completed commercial builds, relying on static paper brochures for enterprise bids.",
        solution: "Designed and delivered a responsive digital showcase paired with a lightweight admin CMS for field teams to publish new projects directly.",
        impact: "Client website redesign",
        impactMetric: "Live",
        impactLabel: "Production client site",
        technologies: ["PHP", "Dynamic CMS", "JavaScript", "PostgreSQL", "Responsive Web"],
        demoUrl: "https://infinitygroup.tech",
        githubUrl: "https://github.com/Zaheen06",
        imageUrl: "/projects/infinity-group.png",
        featured: false,
        isCaseStudy: false,
        category: "Client Work",
    },
];
