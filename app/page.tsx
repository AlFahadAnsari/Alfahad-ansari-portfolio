import { IntroHero } from "@/components/intro/IntroHero";
import { HeroStats } from "@/components/sections/HeroStats";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Automation } from "@/components/sections/Automation";
import { Infra } from "@/components/sections/Infra";
import { Skills } from "@/components/sections/Skills";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";

/**
 * Home is tuned for hiring managers and freelance clients: who I am and what I
 * build, proof (selected work + automation impact), experience, skills, how I
 * work, then two clear ways to get in touch. The full career story and stats
 * live on /journey; the full project index on /projects.
 */
export default function HomePage() {
  return (
    <>
      <IntroHero />
      <HeroStats />
      <About />
      <Work />
      <Automation />
      <Infra />
      <Experience />
      <Skills />
      <Process />
      <Contact />
    </>
  );
}
