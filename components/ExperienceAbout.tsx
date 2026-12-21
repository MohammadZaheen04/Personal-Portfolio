'use client';

import { experience, about } from '@/data/portfolio';
import { MapPin, GraduationCap, Briefcase } from 'lucide-react';

export default function ExperienceAbout() {
    return (
        <section id="about" className="section-py">
            <div className="container-portfolio">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">

                    {/* ── Left: Experience ── */}
                    <div>
                        <div className="mb-8">
                            <h2 className="section-heading">Where I&apos;ve worked</h2>
                        </div>

                        <div className="space-y-6">
                            {experience.map((item, i) => (
                                <div key={i}>
                                    <div
                                        className="card p-6"
                                        style={{ borderRadius: '14px' }}
                                    >
                                        {/* Role header */}
                                        <div className="flex flex-wrap items-start justify-between gap-4 mb-1">
                                            <div>
                                                <h3
                                                    className="font-display font-semibold text-lg"
                                                    style={{ color: 'var(--text)' }}
                                                >
                                                    {item.role}
                                                </h3>
                                                <div className="flex items-center gap-2 mt-0.5">
                                                    <span
                                                        className="font-semibold text-sm"
                                                        style={{ color: 'var(--accent)' }}
                                                    >
                                                        {item.company}
                                                    </span>
                                                    <span style={{ color: 'var(--border)' }}>·</span>
                                                    <span
                                                        className="text-sm flex items-center gap-1"
                                                        style={{ color: 'var(--muted)' }}
                                                    >
                                                        <MapPin className="w-3 h-3" />
                                                        {item.location}
                                                    </span>
                                                </div>
                                            </div>
                                            <span
                                                className="chip flex-shrink-0"
                                                style={{ fontSize: 11 }}
                                            >
                                                {item.period}
                                            </span>
                                        </div>

                                        {/* Type badge */}
                                        <div className="mt-3 mb-4">
                                            <span
                                                className="chip chip-accent"
                                                style={{ fontSize: 11 }}
                                            >
                                                <Briefcase className="w-2.5 h-2.5 inline mr-1" />
                                                {item.type === 'full-time' ? 'Full-time' : 'Internship'}
                                            </span>
                                        </div>

                                        {/* Bullets */}
                                        <ul className="space-y-2">
                                            {item.bullets.map((bullet, j) => (
                                                <li
                                                    key={j}
                                                    className="text-sm leading-relaxed flex gap-2"
                                                    style={{ color: 'var(--muted)' }}
                                                >
                                                    <span
                                                        className="w-1 h-1 rounded-full mt-2 flex-shrink-0"
                                                        style={{ background: 'var(--accent)' }}
                                                    />
                                                    {bullet}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Right: About ── */}
                    <div>
                        <div className="mb-8">
                            <h2 className="section-heading">A little about me</h2>
                        </div>

                        <div>
                            <p
                                className="text-base md:text-lg leading-relaxed mb-8"
                                style={{ color: 'var(--muted)', maxWidth: '48ch' }}
                            >
                                {about.bio}
                            </p>
                        </div>

                        {/* Education card */}
                        <div>
                            <div
                                className="card p-5 flex items-start gap-4"
                                style={{ borderRadius: '14px' }}
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{
                                        background: 'rgba(var(--accent-rgb), 0.1)',
                                        border: '1px solid rgba(var(--accent-rgb), 0.2)',
                                        color: 'var(--accent)',
                                    }}
                                >
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <div>
                                    <p
                                        className="font-semibold text-sm mb-0.5"
                                        style={{ color: 'var(--text)' }}
                                    >
                                        {about.education.degree}
                                    </p>
                                    <p
                                        className="text-sm"
                                        style={{ color: 'var(--muted)' }}
                                    >
                                        {about.education.institution}
                                        <span style={{ color: 'var(--border)' }}> · </span>
                                        {about.education.year}
                                        <span style={{ color: 'var(--border)' }}> · </span>
                                        {about.education.cgpa} CGPA
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Location */}
                        <div>
                            <div
                                className="mt-4 flex items-center gap-2 text-sm"
                                style={{ color: 'var(--muted)' }}
                            >
                                <MapPin className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                                Based in {about.location}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
