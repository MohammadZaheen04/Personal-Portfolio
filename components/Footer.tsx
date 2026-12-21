import { personalInfo } from '@/data/portfolio';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="container-portfolio flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
            <span>© {new Date().getFullYear()} {personalInfo.name}</span>
            <a href="#home" className="flex items-center gap-1">Back to top <ArrowUp size={16} /></a>
        </footer>
    );
}
