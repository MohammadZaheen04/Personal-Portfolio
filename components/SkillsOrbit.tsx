import { personalInfo, skillGroups } from '@/data/portfolio';

export default function SkillsOrbit() {
    return (
        <section id="skills" className="section-py">
            <div className="container-portfolio skills-layout">
                <div>
                    <h2 className="section-heading">What I work with</h2>
                    <p>{personalInfo.bio}</p>
                </div>
                <dl>
                    {skillGroups.map(group => (
                        <div key={group.label}>
                            <dt>{group.label}</dt>
                            <dd>{group.skills.join(', ')}</dd>
                        </div>
                    ))}
                    <div>
                        <dt>Learning</dt>
                        <dd>Vector Embeddings (pgvector), Local LLM Inference</dd>
                    </div>
                </dl>
            </div>
        </section>
    );
}
