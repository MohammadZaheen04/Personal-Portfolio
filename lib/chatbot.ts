// lib/chatbot.ts
// Rule engine for Mohammad Zaheen's Portfolio Assistant

import { about, experience, otherProjects, personalInfo, projects, skillGroups } from '@/data/portfolio';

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
    { intent: 'experience', patterns: [/\b(edutainer|vrif|vtu|internships?|intern|lms|scorm|experience|current role|current job|where does he work|work experience|internship experience|work history)\b/i] },
    { intent: 'education', patterns: [/\b(education|cgpa|sgbit|college|degree|graduated?)\b/i] },
    { intent: 'location', patterns: [/\b(location|based|live|city|located)\b/i] },
    { intent: 'languages', patterns: [/\blanguages?\b/i] },
    { intent: 'projects', patterns: [/\b(projects?|case studies|case study)\b/i] },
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
            return `Hello${name}! Ask me about Mohammad’s work at Edutainer, his internships or his projects.`;

        case 'who_are_you':
            return `${personalInfo.name} is a ${personalInfo.title} based in ${about.location}. He has over a year of combined internship and full-time experience. He currently works as a frontend developer at Edutainer.`;

        case 'skills':
        case 'tech_stack':
            return skillGroups.map(group => `**${group.label}** — ${group.skills.join(', ')}`).join('\n');
        case 'languages':
        case 'frontend':
        case 'backend':
        case 'database':
        case 'frameworks': {
            const label = intent === 'frameworks' ? 'frontend' : intent;
            const group = skillGroups.find(item => item.label.toLowerCase().startsWith(label));
            return group ? group.skills.join(', ') : generateBotResponse('skills');
        }
        case 'ai':
            return 'Mohammad used the Gemini API in QuizNest to generate multiple-choice quizzes from PDFs, notes and topics. The app grades answers and gives feedback.';

        case 'projects':
        case 'specific_project':
            return projects.map(project => `**${project.title}** (${project.year}) — ${project.description}`).join('\n\n');

        case 'experience':
            return experience.map(item => `**${item.role}** at ${item.company} (${item.period})\n${item.bullets[0]}`).join('\n\n');

        case 'education': {
            const { degree, institution, year, cgpa } = about.education;
            return `Mohammad earned a ${degree} at ${institution} (${year}). His CGPA was ${cgpa}.`;
        }

        case 'hire':
        case 'freelance':
        case 'availability':
            return `For work inquiries, reach Mohammad at **${personalInfo.email}** or connect on LinkedIn at **${personalInfo.social.linkedin}**.`;

        case 'contact':
        case 'email':
            return `You can contact Mohammad directly via email at **${personalInfo.email}** or via LinkedIn (**${personalInfo.social.linkedin}**).`;

        case 'github':
            return `You can explore Mohammad's open-source repositories and code at **${personalInfo.social.github}**.`;

        case 'linkedin':
            return `Mohammad's LinkedIn profile is located at **${personalInfo.social.linkedin}**.`;

        case 'resume':
            return 'Use Résumé in the navigation to open the PDF or download it from Contact.';

        case 'learning':
            return 'Mohammad works on student enrollment, elective registration, SCORM courses and learning progress tracking at Edutainer.';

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
            return `Mohammad is based in ${about.location}, India.`;

        case 'pricing':
            return `Contract rates and project scope estimates are determined by requirements and timeline. Feel free to contact Mohammad at **${personalInfo.email}** with project specifications.`;

        case 'process':
        case 'strengths':
            return 'At Edutainer, Mohammad works with backend developers on API contracts, builds reusable React components and runs functional and regression tests.';

        case 'joke':
            return pickRandom([
                `Why do programmers prefer dark mode?\n\nBecause light attracts bugs! 🐛`,
                `A SQL query walks into a bar, strolls up to two tables and asks...\n\n"Can I join you?" 🍻`,
            ]);

        case 'goodbye':
            return `Thank you for visiting${name}! Feel free to reach out to Mohammad directly if you have any opportunities or questions.`;

        case 'help':
        default:
            return 'Ask me about Mohammad’s work at Edutainer, his education, technical skills, projects or contact details.';
    }
}

export function handleChatMessage(input: string, userName?: string): string {
    const normalized = input.toLowerCase().replace(/\s+/g, '');
    const project = [...projects, ...otherProjects].find(item =>
        normalized.includes(item.title.toLowerCase().replace(/\s+/g, ''))
    );
    if (project) {
        return `**${project.title}**\n\n${project.description} ${project.solution}\n\n**Tools** — ${project.technologies.join(', ')}`;
    }
    return generateBotResponse(classifyIntent(input), userName);
}
