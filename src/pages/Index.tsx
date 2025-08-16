import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import  Header  from "@/components/Header";
import OurWork from "@/components/OurWork";
import About from "@/components/About";


const Index = () => {
  return (
    <div className="min-w-[396px]">
      <Header/>
      <Hero />
      <Services />
      <OurWork />
      <About />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
