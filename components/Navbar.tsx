'use client';
import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu } from 'lucide-react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'servicios', 'trabajos', 'contacto'];
      // Offset by some pixels so it triggers slightly before hitting the top
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'trabajos', label: 'Trabajos' },
    { id: 'contacto', label: 'Contacto' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-slate-950/85 backdrop-blur-md py-4 transition-all duration-300">
      <div className="container mx-auto px-7 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' })}>
          <img src="/images/logo.png" alt="Logo" width={70} height={70} />
          <span className="text-xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              inn·
            </span><span className="text-foreground text-white">pulse</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`hover:text-cyan-400 transition-colors relative ${activeSection === link.id ? 'text-cyan-400' : 'text-white/80'}`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400"></span>
              )}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <button 
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#0f172a] hover:bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2 group border border-slate-800"
          >
            Hablemos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <button className="md:hidden p-2 text-white">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
