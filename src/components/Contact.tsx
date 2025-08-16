import { Instagram , Linkedin, Facebook  } from "lucide-react";

import whatsappIcon from "@/assets/whatsapp.svg";
import Formulario from "./Form";

const Contact = () => {
  return (
    <section className="grid lg:grid-cols-2  px-0 gap-8 p-12 md:p-24 min-h-screen order-2 md:order-1">
      <div className="container mx-auto md:px-10 lg:px-26">

          <h2 className="text-[32px] md:text-[84px] font-urbanist font-extrabold mb-4 text-primary-foreground leading-none">
            Entre em contato
          </h2>       
          <p className="text-gray-600 mb-5 lg:mb-16 xl:mb-0 pe-5 font-urbanist text-base md:text-2xl">
            Estamos prontos para ouvir  suas ideias e transformá-las em sites incríveis.
          </p>
     
          <ul className="flex md:grid md:grid-cols-4 gap-8 pt-6 lg:pe-5 xl:pe-40">
                <li>
                    <a href="#"  className="bg-purple-700 w-11 h-11 rounded-full flex items-center justify-center hover:bg-purple-800 transition-colors">
                        <img src={whatsappIcon} alt="Icone Whatsapp" className="h-5 w-5"  />
                    </a>
                </li>
                <li>
                    <a href="#" className="bg-purple-700 w-11 h-11 rounded-full flex items-center justify-center hover:bg-purple-800 transition-colors">
                        <Instagram className="h-5 w-5 stroke-white/100 "/>
                    </a>
                </li>
                <li>
                    <a href="#" className="bg-purple-700 w-11 h-11 rounded-full flex items-center justify-center hover:bg-purple-800 transition-colors">
                        <Facebook className="h-5 w-5" fill="white" stroke="none" />
                    </a>
                </li>
                <li>
                    <a href="#" className="bg-purple-700 w-11 h-11 rounded-full flex items-center justify-center hover:bg-purple-800 transition-colors">
                        <Linkedin className="h-5 w-5" fill="white" stroke="none" />
                    </a>
                </li>
          </ul>
        </div>
        <div className="container mx-auto lg:px-20 ">
            <p className="text-[32px] md:text-[48px] pb-4 font-urbanist font-black mb-4 text-primary-foreground leading-none">
              Peça um orçamento!
            </p>    
            <Formulario/>
        </div>
    </section>
  );
};

export default Contact;