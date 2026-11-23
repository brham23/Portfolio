import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Interests from "@/components/sections/Interests";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Statement from "@/components/sections/Statement";
import Learning from "@/components/sections/Learning";
import Contact from "@/components/sections/Contact";
import Marquee from "@/components/ui/Marquee";
import { interests } from "@/content/profile";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={interests.map((i) => i.title)}
        className="border-y border-white/10 bg-electric py-5 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:py-7 sm:text-4xl [&_.text-electric]:text-white/50"
      />
      <About />
      <Interests />
      <Skills />
      <Projects />
      <Journey />
      <Statement />
      <Learning />
      <Contact />
    </>
  );
}
