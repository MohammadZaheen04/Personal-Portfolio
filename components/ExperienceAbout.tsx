import { about, experience, personalInfo } from '@/data/portfolio';

const employers = Array.from(new Set(experience.map(item => item.company)));

export default function ExperienceAbout() {
    const { education } = about;

    return (
        <section id="about" className="section-py" aria-labelledby="about-title">
            <div className="container-portfolio about-layout">
                <div className="about-intro">
                    <h2 id="about-title" className="section-heading">About me</h2>
                    <p className="about-bio">{personalInfo.bio}</p>
                    <div className="education">
                        <h3>Education</h3>
                        <p className="font-semibold">{education.degree}</p>
                        <p>{education.institution}</p>
                        <p>{education.year} · CGPA {education.cgpa}</p>
                    </div>
                </div>

                <section aria-labelledby="experience-title">
                    <h2 id="experience-title" className="section-heading">Experience</h2>
                    {employers.map(company => {
                        const roles = experience.filter(item => item.company === company);
                        return (
                            <article className="employer" key={company}>
                                <header>
                                    <h3>{company}</h3>
                                    <span>{roles[0].location}</span>
                                </header>
                                <ol className="career-timeline">
                                    {roles.map(({ role, period, bullets }) => (
                                        <li key={period} aria-current={period.endsWith('Present') ? 'step' : undefined}>
                                            <div className="role-heading">
                                                <h4>{role}</h4>
                                                <span>{period}</span>
                                            </div>
                                            <p>{bullets.join(' ')}</p>
                                        </li>
                                    ))}
                                </ol>
                            </article>
                        );
                    })}
                </section>
            </div>
        </section>
    );
}
