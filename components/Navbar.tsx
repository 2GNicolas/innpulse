import React from 'react';
import { ArrowRight, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 glass-panel py-4 transition-all duration-300">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <img src="/images/logo.png" alt="Logo" width={100} height={100}/>
          <span className="text-xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              inn·
            </span><span className="text-foreground">pulse</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-primary transition-colors text-primary relative">
            Inicio
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"></span>
          </a>
          <a href="#" className="hover:text-primary transition-colors">Servicios</a>
          <a href="#" className="hover:text-primary transition-colors">Trabajos</a>
          <a href="#" className="hover:text-primary transition-colors">Nosotros</a>
          <a href="#" className="hover:text-primary transition-colors">Contacto</a>
        </div>
        
        <div className="hidden md:block">
          <button className="bg-[#0f172a] hover:bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2 group">
            Hablemos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <button className="md:hidden p-2">
          <Menu className="w-6 h-6 text-slate-600" />
        </button>
      </div>
    </nav>
  );
}
