import { Link } from "react-router-dom";

import { Instagram , Linkedin, Facebook  } from "lucide-react";

import whatsappIcon from "@/assets/whatsapp.svg"
import logoOrbz from "@/assets/logo.svg"

const Header = () => {
    return (
        <header className="grid md:grid-cols-[1fr_2fr_1fr] justify-items-end items-center bg-foreground text-background py-4">
            <h1>
                <Link to={"/"}><img src={logoOrbz} alt="Logo Orbz" className="w-192px"/></Link>
            </h1>
            <ul className= "grid md:grid-cols-5 justify-items-end gap-8 font-urbanist text-2xl font-semibold">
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
                    <a href="#">Nós </a>
                </li>
                <li>
                    <a href="#">Contato </a>
                </li>
            </ul>
            <ul className="grid md:grid-cols-4 gap-8 pe-20">
                <li>
                    <a href="#">
                        <img src={whatsappIcon} alt="Icone Whatsapp" className="h-5 w-5"  />
                    </a>
                </li>
                <li>
                    <a href="#" className="text-background/60 hover:text-background transition-colors">
                        <Instagram className="h-5 w-5 stroke-white/100 "/>
                    </a>
                </li>
                <li>
                    <a href="#" className="text-background/60 hover:text-background transition-colors">
                        <Facebook className="h-5 w-5" fill="white"  />
                    </a>
                </li>
                <li>
                    <a href="#" className="text-background/60 hover:text-background transition-colors">
                        <Linkedin className="h-5 w-5" fill="white"  />
                    </a>
                </li>
            </ul>
        </header>
    )
}

export default Header