'use client';
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Work() {
  const [rotation, setRotation] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setRotation(prev => prev - 60); // 360 / 6 items = 60
    }, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handlePrev = () => setRotation(prev => prev + 60);
  const handleNext = () => setRotation(prev => prev - 60);

  const projects = [
    {
      id: 1,
      title: "Ecommerce Moderna",
      category: "DESARROLLO",
      subtitle: "Tienda online a medida",
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=500&q=80",
      color: "blue"
    },
    {
      id: 2,
      title: "Campaña de Lanzamiento",
      category: "PAUTA DIGITAL",
      subtitle: "+250% en conversiones",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80",
      color: "emerald"
    },
    {
      id: 3,
      title: "Video IA - Relojes",
      category: "AUDIOVISUAL",
      subtitle: "Producción con IA generativa",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
      color: "purple"
    },
    {
      id: 4,
      title: "App de Reservas",
      category: "DESARROLLO",
      subtitle: "Aplicación móvil completa",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80",
      color: "blue"
    },
    {
      id: 5,
      title: "Rebranding Corporativo",
      category: "AUDIOVISUAL",
      subtitle: "Identidad visual y fotográfica",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&q=80",
      color: "purple"
    },
    {
      id: 6,
      title: "Campaña Black Friday",
      category: "PAUTA DIGITAL",
      subtitle: "Récord histórico de ventas",
      image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=500&q=80",
      color: "emerald"
    }
  ];

  return (
    <section id="trabajos" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* SECCIÓN DE PORTAFOLIO (CARRUSEL) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full border border-purple-200 bg-purple-50 text-purple-600 text-xs font-semibold tracking-wider uppercase mb-4">
              NUESTRO TRABAJO
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Ideas que se convierten en resultados
            </h2>
          </div>
          
          <div className="mt-8 md:mt-0 flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 hide-scrollbar">
            <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0">Todos</button>
            <button className="text-slate-600 hover:bg-slate-200 px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0">Desarrollo</button>
            <button className="text-slate-600 hover:bg-slate-200 px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0">Pauta Digital</button>
            <button className="text-slate-600 hover:bg-slate-200 px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0">Audiovisual</button>
          </div>
        </motion.div>

        {/* Carrusel Interactivo 3D Puro (Cilindro) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-16 mb-24 flex flex-col items-center"
        >
          
          <div className="relative w-full max-w-[1000px] h-[350px] flex items-center justify-center overflow-hidden md:overflow-visible" style={{ perspective: '1200px' }}>
            <motion.div 
              className="relative w-[280px] h-[200px] md:w-[320px] md:h-[220px]"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: rotation }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              {projects.map((project, index) => {
                const angle = index * (360 / projects.length);
                const radius = 300; // Ajuste de distancia desde el centro
                
                return (
                  <div 
                    key={project.id}
                    className="absolute top-0 left-0 w-full h-full rounded-[20px] overflow-hidden shadow-xl border border-slate-200 bg-white group"
                    style={{ 
                      transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                      // Backface visibility visible para que se vean los de atrás como en el GIF
                      backfaceVisibility: 'visible',
                    }}
                  >
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                    
                    {/* Capa de Información */}
                    <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                       <span className={`inline-block px-3 py-1 bg-${project.color}-500 text-white text-[10px] font-bold rounded-full uppercase tracking-wider mb-2 w-fit shadow-sm`}>
                         {project.category}
                       </span>
                       <h3 className="font-bold text-white text-lg leading-tight">{project.title}</h3>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Botones Minimalistas */}
          <div className="flex justify-center items-center gap-4 mt-16 z-10">
             <button onClick={handlePrev} className="w-12 h-12 flex items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-md transition-all bg-white/50 backdrop-blur-sm">
                <ChevronLeft className="w-5 h-5" />
             </button>
             <button onClick={() => setIsAutoPlaying(!isAutoPlaying)} className="px-6 py-3 rounded-full border border-slate-300 bg-white/50 backdrop-blur-sm text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-md text-sm font-semibold transition-all w-32 flex justify-center">
                {isAutoPlaying ? 'Pausar' : 'Automático'}
             </button>
             <button onClick={handleNext} className="w-12 h-12 flex items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-md transition-all bg-white/50 backdrop-blur-sm">
                <ChevronRight className="w-5 h-5" />
             </button>
          </div>
        </motion.div>

      </div>
      
      {/* Estilos para ocultar la barra de desplazamiento estándar */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
