import { About } from '../components/About';
import { Achievements } from '../components/Achievements';
import { AIProjects } from '../components/AIProjects';
import { Contact } from '../components/Contact';
import { Evaluation } from '../components/Evaluation';
import { Expertise } from '../components/Expertise';
import { Experience } from '../components/Experience';
import { Hero } from '../components/Hero';
import { Research } from '../components/Research';
import { Resume } from '../components/Resume';

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <AIProjects />
      <Research />
      <Evaluation />
      <Expertise />
      <Achievements />
      <Resume />
      <Contact />
    </>
  );
}
