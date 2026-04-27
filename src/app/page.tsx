import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Summary from "@/components/Summary";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import SnowParticles from "@/components/SnowParticles";

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />

      <main>
        <SnowParticles />
        <Summary />
        <Experience />
        <Skills />
        <Projects />
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 Akhil Gurijala — Built with Next.js & Framer Motion</p>
        </div>
      </footer>
    </>
  );
}
