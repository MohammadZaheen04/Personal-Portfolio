import HeroIdentity from '@/components/HeroIdentity';
import SkillsOrbit from '@/components/SkillsOrbit';
import ProjectExperience from '@/components/ProjectExperience';
import ExperienceAbout from '@/components/ExperienceAbout';
import ChatContact from '@/components/ChatContact';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <main>
            <HeroIdentity />
            <ProjectExperience />
            <SkillsOrbit />
            <ExperienceAbout />
            <ChatContact aiEnabled={Boolean(process.env.OPENAI_API_KEY?.trim())} />
            <Footer />
        </main>
    );
}
