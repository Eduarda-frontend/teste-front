import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import  Header  from "@/components/Header";
import OurWork from "@/components/OurWork";
import About from "@/components/About";


const Index = () => {
  return (
    <div className="min-w-[396px] overflow-x-hidden">
      <Header/>
      <Hero />
      <Services />
      <OurWork />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
