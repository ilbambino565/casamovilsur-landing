import Hero from "../components/Hero";
import ParaQuien from "../components/ParaQuien";
import JoanBio from "../components/JoanBio";
import FeriaBarcelona from "../components/FeriaBarcelona";
import Benefits from "../components/Benefits";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import ScrollProgress from "../components/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Hero />
      <ParaQuien />
      <JoanBio />
      <FeriaBarcelona />
      <Benefits />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
