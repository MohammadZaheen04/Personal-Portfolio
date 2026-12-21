'use client';

import { personalInfo } from '@/data/portfolio';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const navLinks = [
        { label: 'Home', href: '#home' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
    ];

    const socialLinks = [
        { icon: Github, url: personalInfo.social.github, label: 'GitHub' },
        { icon: Linkedin, url: personalInfo.social.linkedin, label: 'LinkedIn' },
        { icon: Twitter, url: personalInfo.social.twitter, label: 'Twitter / X' },
        { icon: Mail, url: `mailto:${personalInfo.email}`, label: 'Email' },
    ];

    return (
        <footer
            className="border-t"
            style={{
                borderColor: 'var(--border)',
                background: 'var(--surface)',
            }}
        >
            <div className="container-portfolio py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Name */}
                    <span
                        className="font-display font-semibold text-sm"
                        style={{ color: 'var(--text)' }}
                    >
                        {personalInfo.name}
                    </span>

                    {/* Nav links */}
                    <nav aria-label="Footer Navigation">
                        <ul className="flex items-center gap-6">
                            {navLinks.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        className="text-sm transition-colors duration-200"
                                        style={{ color: 'var(--muted)', textDecoration: 'none' }}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Socials + copyright */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((link) => {
                            const Icon = link.icon;
                            return link.url ? (
                                <a
                                    key={link.label}
                                    href={link.url}
                                    target={link.url.startsWith('mailto') ? undefined : '_blank'}
                                    rel="noopener noreferrer"
                                    aria-label={link.label}
                                    className="transition-colors duration-200"
                                    style={{ color: 'var(--muted)' }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ) : null;
                        })}
                        <span
                            className="text-xs font-mono pl-4 border-l"
                            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
                            suppressHydrationWarning
                        >
                            © {currentYear}
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
