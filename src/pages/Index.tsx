import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import  Header  from "@/components/Header";
import OurWork from "@/components/OurWork";

const Index = () => {
  return (
    <div className="min-w-[396px]">
      <Header/>
      <Hero />
      <Features />
      <OurWork />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
