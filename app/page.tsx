import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0A0A0A]">
      <Hero />
      <TrustBar />
      <Services />
      <Portfolio />
      <Footer />
    </main>
  );
}
