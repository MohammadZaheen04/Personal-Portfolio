'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { personalInfo } from '@/data/portfolio';

interface EntryExperienceProps {
    onComplete: () => void;
}

export default function EntryExperience({ onComplete }: EntryExperienceProps) {
    const [showSecondLine, setShowSecondLine] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center"
                style={{ background: 'var(--bg)' }}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            >
                <div className="max-w-4xl px-8 text-center">
                    <div
                        className="rounded-2xl p-8 md:p-12 font-mono border"
                        style={{
                            background: 'var(--surface)',
                            borderColor: 'var(--border)',
                            boxShadow: 'var(--shadow-card)',
                        }}
                    >
                        {/* First line */}
                        <div className="text-xl md:text-3xl mb-6" style={{ color: 'var(--text)' }}>
                            <span style={{ color: 'var(--accent)' }}>$ </span>
                            <TypeAnimation
                                sequence={[
                                    `Hello, I'm ${personalInfo.name}.`,
                                    300,
                                    () => setShowSecondLine(true),
                                ]}
                                wrapper="span"
                                speed={90}
                                className="font-semibold"
                                cursor={!showSecondLine}
                            />
                        </div>

                        {/* Second line */}
                        {showSecondLine && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="text-lg md:text-2xl mb-8"
                            >
                                <span style={{ color: 'rgba(var(--accent-rgb),0.7)' }}>$ </span>
                                <TypeAnimation
                                    sequence={[
                                        'I build full-stack web applications and AI-driven products.',
                                        500,
                                        () => { setTimeout(onComplete, 400); },
                                    ]}
                                    wrapper="span"
                                    speed={90}
                                    style={{ color: 'var(--muted)' }}
                                    cursor={true}
                                />
                            </motion.div>
                        )}

                        {/* Loading dots */}
                        {showSecondLine && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.5, duration: 0.4 }}
                                className="flex items-center justify-center gap-2 text-sm"
                                style={{ color: 'var(--accent)' }}
                            >
                                <div className="flex gap-1">
                                    {[0, 0.2, 0.4].map((d) => (
                                        <motion.div
                                            key={d}
                                            className="w-2 h-2 rounded-full"
                                            style={{ background: 'var(--accent)' }}
                                            animate={{ opacity: [0.3, 1, 0.3] }}
                                            transition={{ duration: 1.5, repeat: Infinity, delay: d }}
                                        />
                                    ))}
                                </div>
                                <span>Loading portfolio...</span>
                            </motion.div>
                        )}
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
