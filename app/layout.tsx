import type { Metadata } from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/caveat';
import './globals.css';
import FloatingNav from '@/components/FloatingNav';

export const metadata: Metadata = {
    title: 'Mohammad Zaheen | Full-Stack & AI Product Engineer',
    description: 'Production full-stack engineering with Next.js, Node.js, and practical LLM integration. Case studies in real-time dispatch systems, automated document assessment, and financial tracking.',
    keywords: ['full stack developer', 'AI engineer', 'Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'LLM integration'],
    authors: [{ name: 'Mohammad Zaheen' }],
    openGraph: {
        title: 'Mohammad Zaheen | Full-Stack & AI Product Engineer',
        description: 'Production full-stack engineering with Next.js, Node.js, and practical LLM integration. Case studies in real-time dispatch systems, automated document assessment, and financial tracking.',
        type: 'website',
    },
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
