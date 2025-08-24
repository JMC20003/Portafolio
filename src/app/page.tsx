import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Conocimientos from "@/components/Conocimientos";
import Experience from "@/components/Experience";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <Hero />
       <About />
       <Services />
       <Experience />
       <Conocimientos />
       <Contact />
    </div>
  );
}
