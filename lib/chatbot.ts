// lib/chatbot.ts
// Rule engine for Mohammad Zaheen's Portfolio Assistant

import { personalInfo, skillCategories, projects, currentlyExploring } from '@/data/portfolio';

// ─── Intent Definitions ────────────────────────────────────────────────────────

export type Intent =
    | 'greeting'
    | 'who_are_you'
    | 'skills'
    | 'frontend'
    | 'backend'
    | 'database'
    | 'projects'
    | 'specific_project'
    | 'experience'
    | 'education'
    | 'contact'
    | 'hire'
    | 'freelance'
    | 'availability'
    | 'social'
    | 'github'
    | 'linkedin'
    | 'email'
    | 'resume'
    | 'learning'
    | 'ai'
    | 'tech_stack'
    | 'location'
    | 'languages'
    | 'frameworks'
    | 'hobbies'
    | 'pricing'
    | 'process'
    | 'strengths'
    | 'weaknesses'
    | 'joke'
    | 'small_talk'
    | 'compliment'
    | 'help'
    | 'thanks'
    | 'goodbye'
    | 'unknown';

// ─── Lexical Rule Definitions ──────────────────────────────────────────────────

interface LexicalRule {
    intent: Intent;
    patterns: RegExp[];
}

const LEXICAL_RULES: LexicalRule[] = [
    {
        intent: 'greeting',
        patterns: [
            /\b(hi|hello|hey|howdy|what'?s up|sup|good (morning|afternoon|evening)|hiya|yo)\b/i,
        ],
    },
    {
        intent: 'thanks',
        patterns: [
            /\b(thanks?|thank you|thx|cheers|appreciate|grateful)\b/i,
        ],
    },
    {
        intent: 'small_talk',
        patterns: [
            /\b(how are you|how'?s it going|what'?s up|how do you do|how are things)\b/i,
        ],
    },
    {
        intent: 'compliment',
        patterns: [
            /\b(cool|awesome|great|nice|good job|impressive|wow|love it|amazing)\b/i,
        ],
    },
    {
        intent: 'goodbye',
        patterns: [
            /\b(bye|goodbye|see ya|later|take care|cya|farewell|peace out)\b/i,
        ],
    },
    {
        intent: 'help',
        patterns: [
            /\b(help|what can you (do|answer|tell)|options|commands|menu|show me|guide)\b/i,
        ],
    },
    {
        intent: 'who_are_you',
        patterns: [
            /\b(who (are you|is zaheen|is mohammad)|about (you|yourself|him)|tell me about|introduce|bio|background|describe yourself)\b/i,
        ],
    },
    {
        intent: 'skills',
        patterns: [
            /\b(skills?|technologies|tech|stack|what (can|does) (he|zaheen|mohammad) (know|build|use)|expertise|proficient|tools?)\b/i,
        ],
    },
    {
        intent: 'frontend',
        patterns: [
            /\b(frontend|front-end|react|next\.?js|tailwind|ui|ux|css|javascript|typescript)\b/i,
        ],
    },
    {
        intent: 'backend',
        patterns: [
            /\b(backend|back-end|node|node\.?js|express|api|apis|rest|server|endpoints?)\b/i,
        ],
    },
    {
        intent: 'database',
        patterns: [
            /\b(database|databases|db|postgres|postgresql|mongodb|sql|nosql|supabase|prisma)\b/i,
        ],
    },
    {
        intent: 'ai',
        patterns: [
            /\b(ai|llm|artificial intelligence|machine learning|gemini|gpt|openai|generative|prompt)\b/i,
        ],
    },
    {
        intent: 'projects',
        patterns: [
            /\b(projects?|portfolio|work|apps?|applications?|what has he built|what did he make)\b/i,
        ],
    },
    {
        intent: 'experience',
        patterns: [
            /\b(experience|history|career|background|qualifications|seniority|track record)\b/i,
        ],
    },
    {
        intent: 'education',
        patterns: [
            /\b(education|degree|university|college|study|school|studies|self-taught|background)\b/i,
        ],
    },
    {
        intent: 'hire',
        patterns: [
            /\b(hire|hiring|job|contract|freelance|available|open to work|opportunities|consulting|rates)\b/i,
        ],
    },
    {
        intent: 'contact',
        patterns: [
            /\b(contact|reach|email|touch|message|connect|call|schedule|meeting)\b/i,
        ],
    },
    {
        intent: 'github',
        patterns: [
            /\b(github|repo|code|open source|git)\b/i,
        ],
    },
    {
        intent: 'linkedin',
        patterns: [
            /\b(linkedin|linked in|professional network|network)\b/i,
        ],
    },
    {
        intent: 'resume',
        patterns: [
            /\b(resume|cv|curriculum vitae|download)\b/i,
        ],
    },
    {
        intent: 'learning',
        patterns: [
            /\b(learning|exploring|studying|currently (into|doing|working on)|new (tech|skills?)|improving)\b/i,
        ],
    },
    {
        intent: 'tech_stack',
        patterns: [
            /\b(tech stack|full.?stack|full stack)\b/i,
        ],
    },
    {
        intent: 'joke',
        patterns: [
            /\b(joke|funny|laugh|make me laugh)\b/i,
        ],
    },
];

// ─── Intent Classifier ─────────────────────────────────────────────────────────

export function classifyIntent(input: string): Intent {
    const trimmed = input.trim().toLowerCase();

    for (const rule of LEXICAL_RULES) {
        for (const pattern of rule.patterns) {
            if (pattern.test(trimmed)) {
                return rule.intent;
            }
        }
    }

    return 'unknown';
}

// ─── Response Generator ────────────────────────────────────────────────────────

function pickRandom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

export function generateBotResponse(intent: Intent, userName?: string): string {
    const name = userName ? `, ${userName}` : '';

    switch (intent) {

        case 'greeting':
            return pickRandom([
                `Hello${name}! 👋 I'm Mohammad Zaheen's AI assistant. Ask me anything about his technical stack, production projects, architecture decisions, or availability!`,
                `Welcome${name}! 😊 I can answer questions about Mohammad's development background, project outcomes, and how to get in touch. What would you like to explore?`,
                `Hi${name}! 🚀 I'm here to provide verified technical details about Mohammad's work in full-stack engineering and AI integration. What can I help you find?`,
            ]);

        case 'who_are_you':
            return `I am the AI assistant for **${personalInfo.name}**, a ${personalInfo.title}.\n\n${personalInfo.bio}\n\nHe is currently investigating ${currentlyExploring.join(' & ')}.`;

        case 'skills':
            return `Mohammad's technical competencies span 6 primary categories:\n\n• **Frontend**: React, Next.js (App Router), TypeScript, Tailwind CSS\n• **Backend**: Node.js, Express, RESTful APIs, WebSockets\n• **Databases**: PostgreSQL, Supabase (RLS & Realtime), MongoDB\n• **AI Integration**: Gemini 1.5 Pro/Flash, Structured JSON extraction, PDF parsing\n• **DevOps**: Git/GitHub CI, Vercel deployments, Docker\n• **Architecture**: ATS parsing engines, geolocation dispatch algorithms\n\nAsk me about any specific layer!`;

        case 'frontend':
            return `For frontend engineering, Mohammad specializes in **React**, **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. He focuses on type safety, fast Time-to-Interactive, clean component architecture, and accessible UX.`;

        case 'backend':
            return `On the backend, Mohammad builds with **Node.js**, **Express**, and **PostgreSQL/Supabase**. His builds include real-time geolocation matching (Roadside Rescue) and serverless API endpoints with strict input validation.`;

        case 'database':
            return `Mohammad primarily architectures applications on **PostgreSQL** and **Supabase**, leveraging Row Level Security, relational modeling, and real-time event triggers. He also has working experience with **MongoDB** and **Prisma ORM**.`;

        case 'ai':
            return `Mohammad implements practical generative AI integrations:\n\n• **QuizNest**: Multi-page PDF ingestion pipeline using Gemini API with structured JSON schemas for automated exam generation.\n• **Expense Guru**: Automated transaction categorization with Gemini 1.5 Pro and rule fallbacks.\n• **Prompt Engineering**: Schema-enforced outputs and few-shot formatting for consistent data extraction.`;

        case 'tech_stack':
            return `Mohammad's primary technical stack is:\n\n⚡ **Frontend**: Next.js, React, TypeScript, Tailwind CSS\n🖥️ **Backend**: Node.js, Express, REST APIs\n🗄️ **Database**: PostgreSQL, Supabase\n🤖 **AI**: Gemini 1.5 API (Structured Output)\n🚢 **Deployment**: Vercel, Git/GitHub CI`;

        case 'projects':
            return `Mohammad has shipped 5 distinct production web applications:\n\n1. **Roadside Rescue** — Real-time geolocation dispatch platform (reduced help request time by 40%)\n2. **QuizNest** — Generative AI document-to-quiz assessment tool (<5s generation)\n3. **Expense Guru** — Automated expense categorization system\n4. **ResumePilot** — ATS compliance resume builder\n5. **Infinity Group** — Commercial construction showcase with custom CMS\n\nYou can ask for detailed engineering breakdowns on any of them!`;

        case 'specific_project': {
            const p = pickRandom(projects);
            return `Here is a breakdown of **${p.title}**:\n\n**Problem**: ${p.problem}\n**Engineering Approach**: ${p.solution}\n**Tech Stack**: ${p.technologies.join(', ')}\n**Outcome**: ${p.impact}`;
        }

        case 'experience':
            return `Mohammad is an experienced Full-Stack Engineer who builds and ships end-to-end production systems. His portfolio includes complex event-driven applications (live emergency dispatch tracking), document-parsing AI engines, and enterprise web solutions.`;

        case 'education':
            return `Mohammad is a self-driven software engineer with a track record of shipping production web applications. He emphasizes disciplined code architecture, clean documentation, and hands-on systems implementation over passive theory.`;

        case 'hire':
        case 'freelance':
        case 'availability':
            return `Mohammad is **available** for select full-stack engineering roles, technical contract work, and AI product architecture.\n\nYou can reach him directly at **${personalInfo.email}** or connect on LinkedIn at **${personalInfo.social.linkedin}**.`;

        case 'contact':
        case 'email':
            return `You can contact Mohammad directly via email at **${personalInfo.email}** or via LinkedIn (**${personalInfo.social.linkedin}**). He typically responds within 24 hours.`;

        case 'github':
            return `You can explore Mohammad's open-source repositories and code at **${personalInfo.social.github}**.`;

        case 'linkedin':
            return `Mohammad's LinkedIn profile is located at **${personalInfo.social.linkedin}**.`;

        case 'resume':
            return `You can download Mohammad's resume directly using the download link in the contact card on this page, or view his experience on LinkedIn.`;

        case 'learning':
            return `Mohammad is currently investigating:\n\n• **${currentlyExploring[0]}** — Vector embeddings and retrieval-augmented workflows with pgvector\n• **${currentlyExploring[1]}** — Local LLM inference and edge runtime performance`;

        case 'thanks':
            return pickRandom([
                `You're welcome${name}! Let me know if you need any other technical details about Mohammad's work.`,
                `Glad to help${name}! Feel free to ask about any specific project or stack choice.`,
            ]);

        case 'small_talk':
            return `I'm operating smoothly! Ready to share any details you need about Mohammad's projects, architecture decisions, or background.`;

        case 'compliment':
            return `Thank you${name}! Mohammad focused heavily on delivering clean craft, verifiable data, and disciplined design on this site.`;

        case 'location':
            return `Mohammad works remotely and collaborates effectively across international time zones via GitHub, Slack, and video syncs.`;

        case 'languages':
            return `Mohammad primarily writes in **TypeScript** and **JavaScript** across both client and server layers, with Python for AI workflows and data scripts.`;

        case 'frameworks':
            return `Mohammad's primary frameworks are **Next.js** (App Router) and **React** for user interfaces, **Tailwind CSS** for styling tokens, and **Node.js/Express** for backend services.`;

        case 'pricing':
            return `Contract rates and project scope estimates are determined by requirements and timeline. Feel free to contact Mohammad at **${personalInfo.email}** with project specifications.`;

        case 'process':
            return `Mohammad's engineering process emphasizes:\n\n1. **Specification & Schema Design**: Modeling relational tables, endpoints, and validation boundaries upfront\n2. **Component Architecture**: Building type-safe, reusable UI modules\n3. **Integration**: Wiring APIs, database queries, and LLM schemas with error handling\n4. **Audit & Optimization**: Performance profiling with Lighthouse, accessibility compliance, and mobile responsive tuning`;

        case 'strengths':
            return `Mohammad's core strengths include:\n\n• **Full-Stack Execution**: Unifying React client state with scalable backend APIs and PostgreSQL\n• **Practical AI Tooling**: Structuring deterministic pipelines around non-deterministic LLMs\n• **Performance & Craft**: Building fast, accessible, responsive web products without bloat`;

        case 'weaknesses':
            return `Mohammad approaches software as an engineer rather than an illustrator—he relies on disciplined design systems, component tokens, and typography rather than drawing manual decorative artwork.`;

        case 'hobbies':
            return `Outside of coding, Mohammad follows developments in generative AI research, open-source web tooling, and systems architecture.`;

        case 'joke':
            return pickRandom([
                `Why do programmers prefer dark mode?\n\nBecause light attracts bugs! 🐛`,
                `A SQL query walks into a bar, strolls up to two tables and asks...\n\n"Can I join you?" 🍻`,
            ]);

        case 'goodbye':
            return `Thank you for visiting${name}! Feel free to reach out to Mohammad directly if you have any opportunities or questions.`;

        case 'help':
            return `You can ask me about:\n\n• **Skills**: "What is Mohammad's tech stack?"\n• **Projects**: "Tell me about Roadside Rescue or QuizNest"\n• **AI**: "How does Mohammad use AI in his apps?"\n• **Availability**: "Is Mohammad available for hire?"\n• **Contact**: "How can I email Mohammad?"`;

        case 'unknown':
        default:
            return `I didn't quite catch that${name}. You can ask about Mohammad's **tech stack**, **featured projects**, **AI integrations**, or **availability**.`;
    }
}

// ─── Main Chat Handler ─────────────────────────────────────────────────────────

export function handleChatMessage(input: string, userName?: string): string {
    const trimmed = input.trim();
    const lowerInput = trimmed.toLowerCase();

    if (lowerInput.includes('expense guru')) {
        const p = projects.find(proj => proj.title === 'Expense Guru');
        return p ? `**Expense Guru** 📊\n\n${p.description}\n\n**Tech**: ${p.technologies.join(', ')}\n**Outcome**: ${p.impact}` : generateBotResponse('unknown', userName);
    }
    if (lowerInput.includes('quiznest') || lowerInput.includes('quiz nest')) {
        const p = projects.find(proj => proj.title === 'QuizNest');
        return p ? `**QuizNest** 📝\n\n${p.description}\n\n**Tech**: ${p.technologies.join(', ')}\n**Outcome**: ${p.impact}` : generateBotResponse('unknown', userName);
    }
    if (lowerInput.includes('roadside rescue')) {
        const p = projects.find(proj => proj.title === 'Roadside Rescue');
        return p ? `**Roadside Rescue** 🚗\n\n${p.description}\n\n**Tech**: ${p.technologies.join(', ')}\n**Outcome**: ${p.impact}` : generateBotResponse('unknown', userName);
    }
    if (lowerInput.includes('resume pilot') || lowerInput.includes('resumepilot')) {
        const p = projects.find(proj => proj.title === 'ResumePilot');
        return p ? `**ResumePilot** 📄\n\n${p.description}\n\n**Tech**: ${p.technologies.join(', ')}\n**Outcome**: ${p.impact}` : generateBotResponse('unknown', userName);
    }
    if (lowerInput.includes('infinity group')) {
        const p = projects.find(proj => proj.title === 'Infinity Group');
        return p ? `**Infinity Group** 🏗️\n\n${p.description}\n\n**Tech**: ${p.technologies.join(', ')}\n**Outcome**: ${p.impact}` : generateBotResponse('unknown', userName);
    }

    const intent = classifyIntent(trimmed);
    return generateBotResponse(intent, userName);
}
