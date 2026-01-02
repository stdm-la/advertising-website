import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Products />
      <Portfolio />
      <About />
      <Contact />
    </div>
  );
}

