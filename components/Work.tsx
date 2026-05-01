'use client';
import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Work() {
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
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full border border-purple-200 bg-purple-50 text-purple-600 text-xs font-semibold tracking-wider uppercase mb-4">
              NUESTRO TRABAJO
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Ideas que se convierten en resultados
            </h2>
          </div>
          
          <div className="mt-8 md:mt-0 flex gap-2">
            <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium">Todos</button>
            <button className="text-slate-600 hover:bg-slate-200 px-5 py-2 rounded-full text-sm font-medium transition-colors">Desarrollo</button>
            <button className="text-slate-600 hover:bg-slate-200 px-5 py-2 rounded-full text-sm font-medium transition-colors">Pauta Digital</button>
            <button className="text-slate-600 hover:bg-slate-200 px-5 py-2 rounded-full text-sm font-medium transition-colors">Audiovisual</button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative h-[240px] rounded-2xl overflow-hidden mb-4 shadow-sm border border-slate-200">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className={`absolute bottom-3 left-3 bg-${project.color}-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider`}>
                  {project.category}
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-slate-500 text-sm">{project.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button className="border border-slate-300 hover:border-slate-400 text-slate-700 px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 group">
            Ver todos los proyectos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
