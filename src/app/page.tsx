// src/app/page.tsx

import Hero from "@/src/components/sections/Hero";
import Services from "@/src/components/sections/Services";
import Projects from "@/src/components/sections/Projects";
import Contact from "@/src/components/sections/Contact";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Services />
      <Projects />
      <Contact />
    </main>
  );
}