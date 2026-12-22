'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import ThemeToggle from './ThemeToggle';

const links = ['Projects', 'Skills', 'About', 'Contact'];

export default function FloatingNav() {
    const [open, setOpen] = useState(false);
    const [current, setCurrent] = useState('');

    const header = useRef<HTMLElement>(null);
    const toggle = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const sections = links.map(label => document.getElementById(label.toLowerCase()));
        function updateSection() {
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            const threshold = Math.min(window.innerHeight * 0.35, 240);
            const index = sections.findIndex(section => section && section.getBoundingClientRect().top > threshold);
            setCurrent(atEnd || index < 0 ? 'Contact' : links[index - 1] ?? '');
        }
        updateSection();
        window.addEventListener('scroll', updateSection, { passive: true });
        window.addEventListener('resize', updateSection);
        return () => {
            window.removeEventListener('scroll', updateSection);
            window.removeEventListener('resize', updateSection);
        };
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        const keyboard = () => root.setAttribute('data-keyboard', '');
        const pointer = () => root.removeAttribute('data-keyboard');
        window.addEventListener('keydown', keyboard, true);
        window.addEventListener('pointerdown', pointer, true);
        return () => {
            window.removeEventListener('keydown', keyboard, true);
            window.removeEventListener('pointerdown', pointer, true);
        };
    }, []);

    useEffect(() => {
        if (!open) return;
        function dismiss(event: Event) {
            if (!header.current?.contains(event.target as Node)) setOpen(false);
        }
        document.addEventListener('pointerdown', dismiss);
        document.addEventListener('focusin', dismiss);
        return () => {
            document.removeEventListener('pointerdown', dismiss);
            document.removeEventListener('focusin', dismiss);
        };
    }, [open]);

    return (
        <header ref={header} className="masthead" onKeyDown={event => {
            if (open && event.key === 'Escape') {
                setOpen(false);
                toggle.current?.focus();
            }
        }}>
            <div className="container-portfolio mast-inner">
                <a href="#home" className="monogram" aria-label={`${personalInfo.name}, home`} onClick={() => setOpen(false)}>
                    MZ<span>.</span>
                </a>
                <div className="nav-actions">
                    <ThemeToggle />
                    <a className="resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                        Résumé <ArrowUpRight size={17} />
                    </a>
                    <button ref={toggle} className="menu" aria-label="Toggle navigation" aria-controls="navigation"
                        aria-expanded={open} onClick={() => setOpen(!open)}>
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
                <nav id="navigation" aria-label="Main" className={open ? 'expanded' : ''}>
                    {links.map(label => (
                        <a key={label} aria-current={current === label ? 'location' : undefined}
                            href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}>
                            {label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
}
