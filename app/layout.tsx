import type { Metadata } from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/caveat';
import './globals.css';
import FloatingNav from '@/components/FloatingNav';

import { personalInfo } from '@/data/portfolio';

const title = `${personalInfo.name} | ${personalInfo.title}`;
const description = 'Full stack developer in Bengaluru building learning management software at Edutainer with React and TypeScript. Projects include Curated Commerce, Veytraq, Roadside Rescue and QuizNest.';

export const metadata: Metadata = {
    title,
    description,
    keywords: ['Full stack developer', 'Frontend developer', 'React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Bengaluru'],
    authors: [{ name: personalInfo.name }],
    openGraph: { title, description, type: 'website' },
    icons: {
        icon: '/icon.png',
        shortcut: '/favicon.ico',
        apple: '/apple-touch-icon.png',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" data-theme="light" suppressHydrationWarning>
            <body className="antialiased">
                <FloatingNav />
                {children}
            </body>
        </html>
    );
}
