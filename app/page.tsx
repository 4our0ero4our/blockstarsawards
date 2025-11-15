import Hero from "./components/Hero";
import HowItAllBegan from "./components/HowItAllBegan";
import WhyBlockstarsExists from "./components/WhyBlockstarsExists";

export default function Home() {
  return (
    <main className="bg-[#0A0A0A] font-sans">
      <Hero />
      <HowItAllBegan />
      <WhyBlockstarsExists />
    </main>
  );
}
