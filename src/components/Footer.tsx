import { Instagram , Linkedin, Facebook  } from "lucide-react";
import whatsappIcon from "@/assets/whatsapp.svg"

import logoOrbz from "@/assets/logo.svg"
import { Link } from "react-router-dom";


const Footer = () => {
  const links = {
    product: ["Features", "Pricing", "API", "Documentation"],
    company: ["About", "Blog", "Careers", "Contact"],
    resources: ["Help Center", "Community", "Guides", "Status"],
    legal: ["Privacy", "Terms", "Security", "Cookies"]
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 gap-8 mb-12">
          <div className="md:col-span-1">
            <h1>
                <Link to={"/"}><img src={logoOrbz} alt="Logo Orbz" className="w-32px w-[127px] lg:w-[213px]"/></Link>
            </h1>
            <p className="text-background/80 w-[187px] md:w-[341px] font-archivo text-xs md:text-xl">
            Em busca de um site que realmente se destaque?  Solicite um orçamento hoje e dê o próximo passo para o sucesso online.
            </p>
           
          </div>
          
          
          <div className="flex justify-between items-end flex-col p-3 lg:p-0">
            <ul className= "hidden lg:grid lg:grid-cols-5 justify-items-center gap-6 xl:justify-items-center font-urbanist text-2xl font-semibold">
                  <li>
                      <a href="#">Home </a>
                  </li>
                  <li>
                      <a href="#">Serviços </a>
                  </li>
                  <li>
                      <a href="#">Portifólio </a>
                  </li>
                  <li>
                      <a href="#">Nós</a>
                  </li>
                  <li>
                      <a href="#">Contato </a>
                  </li>
            </ul>
            <ul className="flex md:grid md:grid-cols-4 gap-3 md:gap-8">
                <li>
                    <a href="#">
                        <img src={whatsappIcon} alt="Icone Whatsapp" className="lg:h-12 lg:w-12"  />
                    </a>
                </li>
                <li>
                    <a href="#" className="text-background/60 hover:text-background transition-colors">
                        <Instagram className="lg:h-12 lg:w-12 stroke-white/100 "/>
                    </a>
                </li>
                <li>
                    <a href="#" className="text-background/60 hover:text-background transition-colors">
                        <Facebook className="lg:h-12 lg:w-12" fill="white"  />
                    </a>
                </li>
                <li>
                    <a href="#" className="text-background/60 hover:text-background transition-colors">
                        <Linkedin className="lg:h-12 lg:w-12" fill="white"  />
                    </a>
                </li>
            </ul>
          </div>
          
          
        </div>
      
      </div>
    </footer>
  );
};

export default Footer;