'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const links = ['Projects', 'Skills', 'About', 'Contact'];

export default function FloatingNav() {
    const [open, setOpen] = useState(false);

    const header = useRef<HTMLElement>(null);
    const toggle = useRef<HTMLButtonElement>(null);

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
                <a href="#home" className="monogram" aria-label="Mohammad Zaheen, home" onClick={() => setOpen(false)}>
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
                        <a key={label} href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}>
                            {label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
}
