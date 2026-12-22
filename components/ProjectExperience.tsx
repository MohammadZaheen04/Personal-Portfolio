'use client';

import { useId, useState } from 'react';
import { otherProjects, projects, Project } from '@/data/portfolio';
import Image from 'next/image';
import { ArrowUpRight, Github, ChevronDown, Plus } from 'lucide-react';

function ProjectLinks({ project }: { project: Project }) {
    const url = project.demoUrl ?? project.imageUrl;
    const label = project.demoUrl ? project.demoLabel ?? 'Live demo' : 'View screenshot';
    return (
        <div className="project-links">
            <a href={url} target="_blank" rel="noopener noreferrer"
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
function ProjectActions({ project }: { project: Project }) {
    const [open, setOpen] = useState(false);
    const detailsId = useId();
    return (
        <div className="project-details">
            <div className="project-actions">
                <button
                    onClick={() => setOpen(!open)}
                    className="flex items-center gap-1 text-sm font-semibold"
                    aria-controls={detailsId}
                    aria-expanded={open}
                >
                    How it works
                    <ChevronDown size={16} />
                </button>
                <ProjectLinks project={project} />
            </div>
            <div id={detailsId} className="detail-body" aria-hidden={!open}>
                <div className="overflow-hidden space-y-4">
                    <div className="first:pt-4">
                        <span className="text-sm font-semibold block mb-1">
                            Problem
                        </span>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                            {project.problem}
                        </p>
                    </div>
                    <div className="first:pt-4">
                        <span className="text-sm font-semibold block mb-1">
                            How I built it
                        </span>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                            {project.solution}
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
                className="object-contain bg-white"
            />
        </a>
    );
}

export default function ProjectExperience() {
    return (
        <section id="projects" className="section-py">
            <div className="container-portfolio">
                <h2 className="section-heading mb-8 md:mb-12">Projects</h2>
                <div className="project-grid">
                    {projects.map(project => (
                        <article key={project.id} className="project-entry">
                            <ProjectPreview project={project} />
                            <div className="project-info">
                                <div className="flex items-baseline justify-between gap-3">
                                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{project.title}</h3>
                                    <span className="project-year">{project.year}</span>
                                </div>
                                <p className="project-copy">{project.description}</p>
                                <p className="project-tools">{project.technologies.join(', ')}</p>
                                <ProjectActions project={project} />
                            </div>
                        </article>
                    ))}
                </div>
                <details className="more-projects">
                    <summary>More projects <Plus size={20} /></summary>
                    {otherProjects.map(project => (
                        <article key={project.id} className="grid md:grid-cols-2 gap-6 md:gap-10 items-center mt-5">
                            <ProjectPreview project={project} />
                            <div>
                                <h3 className="text-2xl font-bold">{project.title}</h3>
                                <p className="project-copy">{project.description}</p>
                                <ProjectActions project={project} />
                            </div>
                        </article>
                    ))}
                </details>
            </div>
        </section>
    );
}
