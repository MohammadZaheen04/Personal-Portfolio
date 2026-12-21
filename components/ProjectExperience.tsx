'use client';

import { useId, useState } from 'react';
import { projects, Project } from '@/data/portfolio';
import Image from 'next/image';
import { ArrowUpRight, Github, ChevronDown } from 'lucide-react';

function ProjectLinks({ project }: { project: Project }) {
    const label = project.demoUrl ? project.demoLabel ?? 'Live demo' : 'View screenshot';
    return (
        <div className="project-links">
            <a href={project.demoUrl ?? project.imageUrl} target="_blank" rel="noopener noreferrer"
                aria-label={`${label} for ${project.title}`}>
                {label} <ArrowUpRight size={16} />
            </a>
            {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={`${project.title} source code`}>
                    <Github size={16} /> Code
                </a>
            )}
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
                        <span className="text-sm font-semibold block mb-1" style={{ color: 'var(--muted)' }}>
                            Problem
                        </span>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                            {problem}
                        </p>
                    </div>
                    <div className="border-l-2 pl-3.5 py-0.5" style={{ borderColor: 'var(--accent)' }}>
                        <span className="text-sm font-semibold block mb-1" style={{ color: 'var(--accent)' }}>
                            How I built it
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

function ProjectPreview({ project }: { project: Project }) {
    return (
        <a className="project-preview relative block overflow-hidden aspect-video"
            href={project.demoUrl ?? project.imageUrl} target="_blank" rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}>
            <Image
                src={project.imageUrl}
                alt={`${project.title} screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
            />
        </a>
    );
}

export default function ProjectExperience() {
    return (
        <section id="projects" className="section-py">
            <div className="container-portfolio">
                <h2 className="section-heading mb-12">Projects</h2>
                <div className="grid sm:grid-cols-2 gap-x-10 gap-y-14 md:gap-y-20">
                    {projects.map(project => (
                        <article key={project.id} className={project.featured
                            ? 'sm:col-span-2 grid md:grid-cols-2 items-center gap-x-10 gap-y-5'
                            : 'space-y-5'}>
                            <ProjectPreview project={project} />
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{project.title}</h3>
                                <p className="project-copy">{project.description}</p>
                                {project.featured && (
                                    <>
                                        <p className="project-tools">{project.technologies.join(', ')}</p>
                                        <ReadMore problem={project.problem} solution={project.solution} />
                                    </>
                                )}
                                <ProjectLinks project={project} />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
