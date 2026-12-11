
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import About from "@/components/About";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="contenido">
        <Hero />
        <Services />
        <Projects />
        <About />
      </main>
    </>
  );
}
