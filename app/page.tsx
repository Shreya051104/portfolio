import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Education } from '@/components/Education';
import { Leadership } from '@/components/Leadership';
import { CodingProfiles } from '@/components/CodingProfiles';
import { Contact } from '@/components/Contact';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Leadership />
      <CodingProfiles />
      <Contact />
    </div>
  );
}
