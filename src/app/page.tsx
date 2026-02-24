import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Statistics from "@/components/Statistics";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="full-width-section">
        <About />
      </div>
      <div className="full-width-section">
        <Services />
      </div>
      <div className="full-width-section">
        <Statistics />
      </div>
      <div className="full-width-section">
        <Projects />
      </div>
      <div className="full-width-section">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
