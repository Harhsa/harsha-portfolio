import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CurrentFocus from "@/components/CurrentFocus";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import LiveProjects from "@/components/LiveProjects";
import Experience from "@/components/Experience";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CurrentFocus />
        <About />
        <Stats />
        <Skills />
        <Projects />
        <LiveProjects />
        <Experience />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
