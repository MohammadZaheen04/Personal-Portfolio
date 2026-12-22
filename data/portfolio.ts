export const personalInfo = {
    name: "Mohammad Zaheen Dhamnekar",
    title: "Full Stack Developer",
    tagline: "I build web applications with React and TypeScript, from the interface to the APIs behind it.",
    bio: "I’m a full stack developer based in Bengaluru. I started building and deploying web applications at VRIF in Belagavi. After a second internship at Edutainer, I joined the team full-time in June 2026.",
    email: "mdzaheenattari@gmail.com",
    social: {
        github: "https://github.com/MohammadZaheen04",
        linkedin: "https://linkedin.com/in/Mohammad-zaheen",
    },
    imagePath: "/my_photo.jpg",
};

export const about = {
    education: {
        degree: "Bachelor of Engineering in Computer Science and Engineering",
        institution: "S.G. Balekundri Institute of Technology, Belagavi",
        year: "2022–2026",
        cgpa: "8.06/10",
    },
    location: "Bengaluru, Karnataka",
};

export const experience = [
    {
        role: "Full Stack Developer",
        company: "Edutainer",
        location: "Bengaluru",
        period: "Jun 2026 – Present",
        bullets: [
            "Build and maintain features for a learning platform, including course browsing, quizzes, notices, and SCORM content, using React, TypeScript, and REST APIs.",
        ],
    },
    {
        role: "Full Stack Developer Intern",
        company: "Edutainer",
        location: "Bengaluru",
        period: "Jan 2026 – Jun 2026",
        bullets: [
            "Developed and deployed full-stack web applications, working on user interfaces, backend functionality, and API integration.",
        ],
    },
    {
        role: "Full Stack Developer Intern",
        company: "VRIF, VTU",
        location: "Belagavi",
        period: "Aug 2025 – Dec 2025",
        bullets: [
            "Gained hands-on experience with modern web technologies by building and deploying full-stack applications.",
        ],
    },
];

export const skillGroups = [
    { label: "Languages", skills: ["JavaScript (ES6+)", "TypeScript", "PHP", "SQL"] },
    { label: "Frontend", skills: ["React.js", "React Hooks", "Next.js", "Vite", "HTML5", "CSS3", "Tailwind CSS", "Axios"] },
    { label: "Backend", skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Prisma ORM", "Zod", "bcryptjs", "Socket.io"] },
    { label: "Databases & platforms", skills: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"] },
    { label: "Tools & deployment", skills: ["Git", "GitHub", "Jira", "VS Code", "Vercel", "Render", "Railway"] },
    { label: "Practices", skills: ["Agile", "Scrum", "SDLC", "Debugging", "Functional testing", "Regression testing"] },
];

export interface Project {
    id: number;
    title: string;
    year?: number;
    description: string;
    problem: string;
    solution: string;
    technologies: string[];
    demoUrl?: string;
    demoLabel?: string;
    githubUrl?: string;
    imageUrl: string;
}

export const projects: Project[] = [
    {
        id: 6,
        title: "Curated Commerce",
        year: 2026,
        description: "A storefront where shoppers can browse a curated selection of products.",
        problem: "The storefront needs to load product data and handle account access securely.",
        solution: "I built the storefront with React 19, Vite and Axios and deployed it on Vercel. The Express API validates requests with Zod, hashes passwords with bcryptjs and uses JWTs for authentication. Prisma connects the API to PostgreSQL.",
        technologies: ["React 19", "Vite", "Axios", "Express.js", "PostgreSQL", "Prisma"],
        githubUrl: `${personalInfo.social.github}/curated-commerce`,
        demoUrl: "https://curated-commerce-ruddy.vercel.app",
        imageUrl: "/projects/curated-commerce.png",
    },
    {
        id: 7,
        title: "Veytraq",
        imageUrl: "/projects/veytraq.png",
        year: 2026,
        description: "Teams manage projects and tasks on shared Kanban boards. Each workspace has its own members and permissions.",
        problem: "Teammates need to see task changes as they happen while keeping each workspace’s projects separate.",
        solution: "I implemented role-based access for each workspace and used Socket.io for live updates. The Node.js backend uses PostgreSQL, Prisma and Redis.",
        technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Redis", "Socket.io"],
    },
    {
        id: 1,
        title: "Roadside Rescue",
        year: 2026,
        description: "Drivers can find a nearby mechanic, track the service in real time and pay through Razorpay.",
        problem: "A stranded driver needs to find nearby help and follow the service request through to payment.",
        solution: "I used Leaflet for the map, Supabase for service data and Socket.io for live updates. I added one-time password verification and integrated Razorpay for payments.",
        technologies: ["Next.js", "TypeScript", "Supabase", "Leaflet", "Socket.io", "Razorpay"],
        demoUrl: "https://roadside-rescue.vercel.app",
        githubUrl: `${personalInfo.social.github}/roadside_rescue`,
        imageUrl: "/projects/roadside-rescue.png",
    },
    {
        id: 2,
        title: "QuizNest",
        year: 2025,
        description: "Students can turn notes, PDFs or a topic into a multiple-choice quiz and get feedback on their answers.",
        problem: "Writing and grading practice questions by hand takes time away from studying.",
        solution: "I connected Next.js to the Gemini API to generate questions from study material. The app uses Supabase and PostgreSQL and evaluates answers automatically.",
        technologies: ["Next.js", "Supabase", "PostgreSQL", "Gemini API"],
        demoUrl: "https://ai-quiz-maker-sigma.vercel.app",
        imageUrl: "/projects/quiznest.png",
    },
];

export const otherProjects: Project[] = [
    {
        id: 3,
        title: "Expense Guru",
        description: "Expense Guru sorts transactions into spending categories and estimates how much you’ll save each month.",
        problem: "Manual expense logging suffers from high user dropout because entering and tagging receipts manually is friction-heavy.",
        solution: "Integrated Gemini 1.5 with deterministic financial rule fallbacks to categorize unstructured expense memos into standard ledger categories with zero manual tagging.",
        technologies: ["Next.js", "Gemini 1.5 Pro", "PostgreSQL", "Supabase Auth", "Chart.js"],
        demoUrl: "https://ai-spend-guru.vercel.app",
        demoLabel: "Open Expenzy",
        imageUrl: "/projects/expense-guru.png",
    },
];
