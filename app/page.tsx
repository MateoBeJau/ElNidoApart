import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ApartmentsSection from "./components/ApartmentsSection";
import Gallery from "./components/Gallery";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <ApartmentsSection />
      <Gallery />
      <Features />
      <Contact />
      <Footer />
    </>
  );
}
