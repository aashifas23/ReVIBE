import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import CTA from "../components/CTA";
import footer from "../components/footer"

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks/>
      <Features />
      <CTA />
      <footer />
    </div>
  );
}