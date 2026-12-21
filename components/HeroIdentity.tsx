import Image from 'next/image';
import { ArrowDown, Github, Linkedin, MapPin } from 'lucide-react';
import { about, personalInfo } from '@/data/portfolio';

export default function HeroIdentity() {
    return (
        <section id="home" className="intro container-portfolio">
            <div>
                <p className="availability">Available for work</p>
                <h1>{personalInfo.name}</h1>
                <p className="role">{personalInfo.title}</p>
                <p className="tagline">{personalInfo.tagline}</p>
                <div className="hero-actions">
                    <a href="#projects" className="btn btn-primary" id="hero-cta-projects">
                        View my work <ArrowDown size={18} />
                    </a>
                    <a href={personalInfo.social.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                        <Github size={22} />
                    </a>
                    <a href={personalInfo.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                        <Linkedin size={22} />
                    </a>
                </div>
            </div>
            <figure className="print">
                <div className="portrait">
                    <Image src={personalInfo.imagePath} alt={personalInfo.name} fill priority sizes="(max-width: 760px) 85vw, 420px" />
                </div>
                <figcaption><MapPin size={20} /> {about.location}, India</figcaption>
                <i className="rays" aria-hidden="true" />
            </figure>
        </section>
    );
}
