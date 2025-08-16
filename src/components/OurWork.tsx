  import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "./ui/carousel";

  import monitor from "@/assets/monitor.svg";
  import table from "@/assets/table.svg";
  import paginationImg from '@/assets/Pagination.svg';
  import { ArrowRight } from "lucide-react";
  
  const OurWork = () => {
    return (
      <section className="py-24 bg-background px-2">
        <div className="container grid md:grid-cols-[1fr_2fr] justify-self-ender items-center lg:gap-5">
          <div className="md:mb-16 justify-self-start">
            <p className="font-urbanist font-extrabold text-sm lg:text-2xl text-primary-foreground max-w-2xl mx-auto">
              Conheça
            </p>
            <h2 className="font-urbanist font-extrabold mb-4 text-primary-foreground  text-[32px] md:text-[84px]">
            Nosso trabalho
            </h2>
          </div>
          
          <div className="gap-8 max-w-6xl ">
            <Carousel className="w-full">
              <CarouselContent>
                <CarouselItem>
                  <div className="rounded-lg ">
                    <img src={table} alt="Mesa com alguém digitando no teclado e várias tabelas de cores espalhadas" />
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="rounded-lg">
                    <img src={monitor} alt="Monitor exibindo um programa de paletas de cores" />
                  </div>
                </CarouselItem>
              </CarouselContent>
            </Carousel>


            <div className="flex justify-center">
            <img className="pt-10 pb-7  flex justify-center" src={paginationImg} alt="Pagination" />

            </div>

            <div className="flex justify-center">
              <button className="flex bg-gradient-primary py-4 font-urbanist px-24 rounded-md text-white text-primary hover:bg-white/90 hover:shadow-glow group">
                Conheça mais
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  };

  export default OurWork;