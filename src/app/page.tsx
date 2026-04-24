import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Summary from "@/components/Summary";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navigation />
      <Hero />

      <main>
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
