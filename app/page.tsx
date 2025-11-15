import Hero from "./components/Hero";
import HowItAllBegan from "./components/HowItAllBegan";
import WhyBlockstarsExists from "./components/WhyBlockstarsExists";
import WhereWeAreHeaded from "./components/WhereWeAreHeaded";
import HowItWorks from "./components/HowItWorks";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0A0A0A] font-sans">
      <Hero />
      <HowItAllBegan />
      <WhyBlockstarsExists />
      <WhereWeAreHeaded />
      <HowItWorks />
      <CTA />
      <Footer />
    </main>
  );
}
