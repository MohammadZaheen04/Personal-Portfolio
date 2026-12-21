'use client';

import { useId, useState } from 'react';
import { projects, Project } from '@/data/portfolio';
import Image from 'next/image';
import { ArrowUpRight, Github, ChevronDown, ExternalLink } from 'lucide-react';

// ─── Browser frame ────────────────────────────────────────────────────────────
function BrowserFrame({ project }: { project: Project }) {
    const displayUrl = project.demoUrl.replace(/^https?:\/\//, '');
    return (
        <div className="browser-frame w-full overflow-hidden">
            {/* Window chrome */}
            <div
                className="flex items-center gap-2 px-4 py-2.5 border-b"
                style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
            >
                <div className="flex gap-1.5" aria-hidden="true">
                    <span className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
                    <span className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
                    <span className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
                </div>
                <div
                    className="flex-1 mx-2 px-3 py-1 rounded-pill text-xs font-mono truncate"
                    style={{
                        background: 'var(--bg)',
                        border: '1px solid var(--border)',
                        color: 'var(--muted)',
                    }}
                >
                    {displayUrl}
                </div>
                <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="p-1 rounded transition-colors duration-200"
                    style={{ color: 'var(--muted)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
                >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
            </div>
            <a className="project-preview relative block overflow-hidden" style={{ aspectRatio: '16/9' }}
                href={project.demoUrl} target="_blank" rel="noopener noreferrer"
                aria-label={`View ${project.title} live demo`}>
                <Image
                    src={project.imageUrl}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top browser-image"
                />
            </a>
        </div>
    );
}

// ─── Read more toggle ─────────────────────────────────────────────────────────
function ReadMore({ problem, solution }: { problem: string; solution: string }) {
    const [open, setOpen] = useState(false);
    const detailsId = useId();
    return (
        <div className="project-details">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1 text-sm font-semibold"
                aria-controls={detailsId}
                aria-expanded={open}
            >
                {open ? 'Less detail' : 'How it works'}
                <ChevronDown size={16} />
            </button>
            <div id={detailsId} className="detail-body" aria-hidden={!open}>
                <div className="overflow-hidden space-y-3">
                    <div className="border-l-2 pl-3.5 py-0.5" style={{ borderColor: 'var(--border)' }}>
                        <span className="text-xs font-mono font-semibold uppercase tracking-wider block mb-1" style={{ color: 'var(--muted)' }}>
                            Problem
                        </span>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                            {problem}
                        </p>
                    </div>
                    <div className="border-l-2 pl-3.5 py-0.5" style={{ borderColor: 'var(--accent)' }}>
                        <span className="text-xs font-mono font-semibold uppercase tracking-wider block mb-1" style={{ color: 'var(--accent)' }}>
                            Engineering approach
                        </span>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                            {solution}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Featured project row (alternating) ──────────────────────────────────────
function FeaturedRow({ project, index }: { project: Project; index: number }) {
    const isEven = index % 2 === 0;

    return (
        <div>
            <div className="card grid md:grid-cols-2 gap-0 overflow-hidden">
                {/* Image */}
                <div
                    className={`${isEven ? 'md:order-1' : 'md:order-2'} project-art min-w-0 p-4 flex items-center`}
                    style={{
                        borderRight: isEven ? '1px solid var(--border)' : undefined,
                        borderLeft: !isEven ? '1px solid var(--border)' : undefined,
                    }}
                >
                    <BrowserFrame project={project} />
                </div>

                {/* Text */}
                <div className={`${isEven ? 'md:order-2' : 'md:order-1'} min-w-0 p-6 md:p-8 flex flex-col justify-center`}>
                    {/* Category + links */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="chip chip-accent" style={{ fontSize: 11 }}>
                            {project.category}
                        </span>
                        <div className="flex items-center gap-2">
                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${project.title} source code`}
                                    className="btn-icon w-8 h-8 flex items-center justify-center rounded-full"
                                >
                                    <Github className="w-4 h-4" />
                                </a>
                            )}
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} live demo`}
                                className="btn-icon w-8 h-8 flex items-center justify-center rounded-full"
                                style={{ color: 'var(--accent)', borderColor: 'rgba(var(--accent-rgb),0.3)' }}
                            >
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Title */}
                    <h3
                        className="font-display font-semibold text-2xl md:text-3xl mb-1"
                        style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}
                    >
                        {project.title}
                    </h3>

                    {/* Tagline */}
                    <p className="text-sm mb-4" style={{ color: 'var(--muted)' }}>
                        {project.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-sm md:text-base leading-relaxed mb-5" style={{ color: 'var(--muted)', maxWidth: '50ch' }}>
                        {project.description}
                    </p>

                    {/* How it works toggle */}
                    <div className="mb-5">
                        <ReadMore problem={project.problem} solution={project.solution} />
                    </div>

                    {/* Tech chips */}
                    <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                            <span key={tech} className="chip">{tech}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Small project card ───────────────────────────────────────────────────────
function SmallCard({ project }: { project: Project }) {
    return (
        <div>
            <div className="card overflow-hidden flex flex-col h-full">
                {/* Screenshot */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                    <Image
                        src={project.imageUrl}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top browser-image"
                    />
                    {/* Overlay with link */}
                    <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                        className="absolute inset-0 flex items-end p-3 demo-overlay"
                        style={{ background: 'rgba(0,0,0,0.4)' }}
                    >
                        <span className="flex items-center gap-1 text-xs font-mono text-white font-medium">
                            <ExternalLink className="w-3 h-3" /> Live demo
                        </span>
                    </a>
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-2">
                        <span className="chip" style={{ fontSize: 11 }}>{project.category}</span>
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} source code`}
                                className="transition-colors duration-200"
                                style={{ color: 'var(--muted)' }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
                            >
                                <Github className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                    <h3
                        className="font-display font-semibold text-lg mb-1"
                        style={{ color: 'var(--text)' }}
                    >
                        {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                        {project.tagline}
                    </p>
                </div>
            </div>
        </div>
    );
}

// ─── Main section ─────────────────────────────────────────────────────────────
export default function ProjectExperience() {
    const featured = projects.filter((p) => p.featured);
    const other = projects.filter((p) => !p.featured);

    return (
        <section id="projects" className="section-py">
            <div className="container-portfolio">
                {/* Header */}
                <div className="mb-12">
                    <h2 className="section-heading">Selected work</h2>
                </div>

                {/* Featured rows */}
                <div className="flex flex-col gap-6 mb-16">
                    {featured.map((project, i) => (
                        <FeaturedRow key={project.id} project={project} index={i} />
                    ))}
                </div>

                {/* Other work */}
                {other.length > 0 && (
                    <>
                        <div className="mb-8 flex items-center gap-4">
                            <h3
                                className="font-display font-semibold text-lg"
                                style={{ color: 'var(--text)' }}
                            >
                                Other work
                            </h3>
                            <div
                                className="flex-1 h-px"
                                style={{ background: 'var(--border)' }}
                            />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-5">
                            {other.map((project) => (
                                <SmallCard key={project.id} project={project} />
                            ))}
                        </div>
                    </>
                )}

                {/* GitHub link */}
                <div className="mt-12">
                    <a
                        href="https://github.com/Zaheen06"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost inline-flex items-center gap-2"
                    >
                        <Github className="w-4 h-4" />
                        More on GitHub
                        <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
}
