import hero from "@/assets/Group 34.svg"

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden font-urbanist">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white ">
        <div className="max-w-[684px] mx-auto">
          <h2 className="text-3xl md:text-7xl font-urbanist font-semibold mb-6 leading-tight">
              &lt;/Criamos juntos seu universo  
              <span className="brush-highlight ps-2">digital único</span>
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed font-archivo">
            Desde o código até o design, estamos aqui para transformar sua ideias em sites incríveis!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;