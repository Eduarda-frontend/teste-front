import { Link } from "react-router-dom";

import { Instagram , Linkedin, Facebook  } from "lucide-react";

import whatsappIcon from "@/assets/whatsapp.svg"
import logoOrbz from "@/assets/logo.svg"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "./ui/menubar";

const Header = () => {
    return (
        <header className="grid grid-cols-[1fr_2fr_1fr] lg:grid-cols-[1fr_2fr_1fr] px-4 md:pe-8 justify-items-end items-center bg-foreground text-background py-4">
            <h1>
                <Link to={"/"}><img src={logoOrbz} alt="Logo Orbz" className="w-32 md:w-192px"/></Link>
            </h1>
            <ul className= "hidden lg:grid lg:grid-cols-5 justify-items-center xl:justify-items-end gap-8 font-urbanist text-2xl font-semibold">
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
            <ul className="flex md:grid md:grid-cols-4 gap-3 md:gap-8 lg:pe-5 xl:pe-20">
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
            <Menubar className="lg:hidden">
                <MenubarMenu>
                    <MenubarTrigger className="h-4">
                        <span className="block h-0.5 bg-white w-full"></span>
                        <span className="block h-0.5 bg-white w-full"></span>
                        <span className="block h-0.5 bg-white w-full"></span>
                    </MenubarTrigger>
                    <MenubarContent>
                        <MenubarItem><a href="#">Home</a></MenubarItem>
                        <MenubarItem><a href="#">Serviços </a></MenubarItem>
                        <MenubarItem><a href="#">Portifólio </a></MenubarItem>
                        <MenubarItem><a href="#">Nós </a></MenubarItem>
                        <MenubarItem><a href="#">Contato </a></MenubarItem>
                    </MenubarContent>
                </MenubarMenu>
            </Menubar>
        </header>
    )
}

export default Header