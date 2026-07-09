import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Certifications from "@/components/Certifications";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="px-6 md:px-12">
        <Hero />
        <Skills />
         <Certifications />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}