import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";
import CareerInterests from "@/components/sections/CareerInterests";
import Learning from "@/components/sections/Learning";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <Expertise />
      <Projects />
      <CareerInterests />
      <Learning />
      <Contact />
    </>
  );
}
