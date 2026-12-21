import { experience, about } from '@/data/portfolio';

export default function ExperienceAbout() {
    const { education } = about;
    return (
        <section id="about" className="section-py">
            <div className="container-portfolio grid md:grid-cols-2 gap-12 md:gap-16">
                <div>
                    <h2 className="section-heading mb-8">About me</h2>
                    <p className="leading-relaxed md:text-lg">{about.bio}</p>
                    <h3 className="mt-7 font-semibold">{education.degree}</h3>
                    <p className="text-sm mt-1">{education.institution}, {education.year} · {education.cgpa} CGPA</p>
                </div>
                <div>
                    <h2 className="section-heading mb-8">Experience</h2>
                    {experience.map(item => (
                        <article key={item.company}>
                            <h3 className="text-xl font-semibold">{item.role} at {item.company}</h3>
                            <p className="text-sm mt-1">
                                {item.period} · {item.location} · {item.type === 'full-time' ? 'Full-time' : 'Internship'}
                            </p>
                            <ul className="mt-5 space-y-2 list-disc pl-5 leading-relaxed">
                                {item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
