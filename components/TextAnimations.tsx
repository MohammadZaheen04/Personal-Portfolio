'use client';

import React, {
    useLayoutEffect,
    useEffect,
    useRef,
    ReactNode,
    CSSProperties,
} from 'react';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Use useLayoutEffect on client, useEffect on server (avoid SSR mismatch)
const useIsomorphicLayoutEffect =
    typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// ─── SplitReveal ─────────────────────────────────────────────────────────────
interface SplitRevealProps {
    text: string;
    mode?: 'words' | 'chars';
    on?: 'load' | 'scroll';
    delay?: number;
    className?: string;
    style?: CSSProperties;
    as?: string;
}

export function SplitReveal({
    text,
    mode = 'words',
    on = 'scroll',
    delay = 0,
    className = '',
    style,
    as: Tag = 'span',
}: SplitRevealProps) {
    const wrapperRef = useRef<HTMLElement>(null);
    const ctxRef = useRef<gsap.Context | null>(null);

    // Split text into units
    const units =
        mode === 'chars'
            ? text.split('')
            : text.split(/(\s+)/);

    useIsomorphicLayoutEffect(() => {
        if (typeof window === 'undefined') return;

        // Reduced motion: just show text as-is
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            if (wrapperRef.current) {
                wrapperRef.current.setAttribute('data-ready', 'true');
            }
            return;
        }

        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        const inners = wrapper.querySelectorAll<HTMLElement>('.split-word-inner');
        if (!inners.length) return;

        const ctx = gsap.context(() => {
            const stagger = mode === 'chars' ? 0.025 : 0.07;

            const anim = gsap.fromTo(
                inners,
                { yPercent: 115, rotate: 4, opacity: 0 },
                {
                    yPercent: 0,
                    rotate: 0,
                    opacity: 1,
                    duration: 1.1,
                    ease: 'expo.out',
                    stagger,
                    delay,
                    onStart: () => {
                        wrapper.setAttribute('data-ready', 'true');
                    },
                }
            );

            if (on === 'scroll') {
                anim.pause();
                ScrollTrigger.create({
                    trigger: wrapper,
                    start: 'top 88%',
                    once: true,
                    onEnter: () => anim.play(),
                });
            } else {
                // on load — just set ready immediately so it animates
                wrapper.setAttribute('data-ready', 'true');
            }
        }, wrapper);

        ctxRef.current = ctx;

        return () => {
            ctx.revert();
            ctxRef.current = null;
        };
    }, [mode, on, delay, text]);

    return (
        // @ts-expect-error dynamic tag
        <Tag
            ref={wrapperRef}
            aria-label={text}
            data-split
            className={className}
            style={{ display: 'block', ...style }}
        >
            {units.map((unit, i) => {
                // Preserve whitespace tokens between words
                if (mode === 'words' && /^\s+$/.test(unit)) {
                    return <span key={i} aria-hidden="true">&nbsp;</span>;
                }
                return (
                    <span key={i} aria-hidden="true" className="split-word-mask">
                        <span className="split-word-inner">{unit}</span>
                    </span>
                );
            })}
        </Tag>
    );
}

// ─── ScrubText ────────────────────────────────────────────────────────────────
interface ScrubTextProps {
    text: string;
    className?: string;
    style?: React.CSSProperties;
    as?: string;
}

export function ScrubText({
    text,
    className = '',
    style,
    as: Tag = 'p',
}: ScrubTextProps) {
    const wrapperRef = useRef<HTMLElement>(null);
    const ctxRef = useRef<gsap.Context | null>(null);

    const words = text.split(/(\s+)/);

    useIsomorphicLayoutEffect(() => {
        if (typeof window === 'undefined') return;

        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        // Reduced motion: full opacity
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            wrapper.querySelectorAll<HTMLElement>('.scrub-word').forEach((el) => {
                el.style.opacity = '1';
            });
            return;
        }

        const wordEls = wrapper.querySelectorAll<HTMLElement>('.scrub-word');

        const ctx = gsap.context(() => {
            gsap.fromTo(
                wordEls,
                { opacity: 0.16 },
                {
                    opacity: 1,
                    ease: 'none',
                    stagger: 0.12,
                    scrollTrigger: {
                        trigger: wrapper,
                        start: 'top 82%',
                        end: 'bottom 48%',
                        scrub: true,
                    },
                }
            );
        }, wrapper);

        ctxRef.current = ctx;

        return () => {
            ctx.revert();
            ctxRef.current = null;
        };
    }, [text]);

    return (
        // @ts-expect-error dynamic tag
        <Tag
            ref={wrapperRef}
            className={className}
            style={style}
            aria-label={text}
        >
            {words.map((word, i) => {
                if (/^\s+$/.test(word)) {
                    return <span key={i}>&nbsp;</span>;
                }
                return (
                    <span
                        key={i}
                        aria-hidden="true"
                        className="scrub-word"
                        style={{ display: 'inline-block' }}
                    >
                        {word}
                    </span>
                );
            })}
        </Tag>
    );
}

// ─── FadeUp ───────────────────────────────────────────────────────────────────
// Lightweight fade-up-16px once on enter for cards/rows
interface FadeUpProps {
    children: ReactNode;
    delay?: number;
    className?: string;
    as?: string;
}

export function FadeUp({
    children,
    delay = 0,
    className = '',
    as: Tag = 'div',
}: FadeUpProps) {
    const ref = useRef<HTMLElement>(null);
    const ctxRef = useRef<gsap.Context | null>(null);

    useIsomorphicLayoutEffect(() => {
        if (typeof window === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const el = ref.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                el,
                { opacity: 0, y: 16 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'expo.out',
                    delay,
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 90%',
                        once: true,
                    },
                }
            );
        }, el);

        ctxRef.current = ctx;
        return () => {
            ctx.revert();
        };
    }, [delay]);

    return (
        // @ts-expect-error dynamic tag
        <Tag ref={ref} className={className}>
            {children}
        </Tag>
    );
}
