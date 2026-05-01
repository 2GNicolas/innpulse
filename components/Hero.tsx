'use client';
import React from 'react';
import { ArrowRight, Play, Code2, BarChart } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import ParticleNetwork from "./ParticleNetwork";

export default function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-white to-slate-50 min-h-screen flex items-center">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-100/50 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-[120px] pointer-events-none" />
        <ParticleNetwork />
      </div>

      <div className="container mx-auto px-6 relative z-10 pointer-events-none">
        {/* Reactivate pointer events for interactive elements */}
        <div className="grid lg:grid-cols-2 gap-16 items-center pointer-events-auto">

          {/* Left content - Light Theme style */}
          <div className="max-w-xl">
            <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-6 shadow-sm">
              <div className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold tracking-wider uppercase">
                Agencia de Crecimiento Digital
              </div>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6 text-slate-900">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                INNOVACIÓN</span><br />
              QUE IMPULSA<br />
              {/* <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                TU CRECIMIENTO
              </span> */}
            </h1>

            <p className="text-lg text-slate-600 mb-10 max-w-md leading-relaxed">
              Transformamos ideas en soluciones digitales que generan crecimiento real para pequeñas y medianas empresas.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button className="bg-slate-900 hover:bg-black text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-lg shadow-slate-900/20 flex items-center gap-2 group">
                Ver servicios
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-8 py-3.5 rounded-full font-medium transition-all shadow-sm flex items-center gap-2 group">
                Contáctanos
                <svg className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>

            <div className="bg-white/50 backdrop-blur-sm border border-slate-200 rounded-2xl p-5 max-w-md shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Quiénes Somos</h3>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                Somos tu aliado tecnológico con más de 5 años creando ecosistemas digitales enfocados en rentabilidad y escalabilidad.
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-slate-200/60">
                <div className="flex -space-x-3">
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src="https://i.pravatar.cc/150?img=32" alt="User" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src="https://i.pravatar.cc/150?img=12" alt="User" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src="https://i.pravatar.cc/150?img=47" alt="User" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="text-xs">
                  <div className="font-bold text-slate-900 text-sm">+50 EMPRESAS</div>
                  <div className="text-slate-500">ya han crecido con nosotros</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content - Interactive Growth Engine with Floating Cards */}
          <div className="relative h-[600px] w-full flex items-center justify-center">

            {/* Particle Network Engine moved to background */}

            {/* Floating Cards - Crystal effect from the white image */}

            {/* Tarjeta 1: Desarrollo */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-0 left-2 md:top-[-20px] md:-left-0 z-20 cursor-pointer group"
              onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <div className="absolute -inset-2 bg-cyan-400/20 rounded-3xl blur-xl group-hover:bg-cyan-400/40 transition-colors duration-500"></div>
              <div className="bg-white/20 backdrop-blur-2xl p-4 md:p-5 rounded-[1.5rem] w-[160px] sm:w-[180px] md:w-[230px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white/30 relative overflow-hidden group-hover:border-cyan-300/50 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all duration-300">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-cyan-50/50 text-cyan-600 flex items-center justify-center mb-3 md:mb-4 shadow-sm border border-cyan-100/40 backdrop-blur-md group-hover:scale-110 group-hover:bg-cyan-100/80 transition-all">
                  <Code2 className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1 md:mb-2 text-base md:text-lg group-hover:text-cyan-600 transition-colors">Desarrollo</h3>
                <ul className="hidden md:block text-xs text-slate-500 space-y-2 mb-2">
                  <li>Apps Web & Móviles</li>
                  <li>Automatización</li>
                  <li>Ecommerce</li>
                  <li>Videojuegos</li>
                </ul>
                <div className="mt-2 md:mt-4 flex items-center text-slate-400 group-hover:text-cyan-500 transition-colors">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

            {/* Tarjeta 2: Pauta Digital */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/3 right-2 md:top-32 md:-right-0 z-20 cursor-pointer group"
              onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <div className="absolute -inset-2 bg-blue-400/20 rounded-3xl blur-xl group-hover:bg-blue-400/40 transition-colors duration-500"></div>
              <div className="bg-white/20 backdrop-blur-2xl p-4 md:p-5 rounded-[1.5rem] w-[160px] sm:w-[180px] md:w-[220px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white/30 relative overflow-hidden group-hover:border-blue-300/50 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-blue-50/50 text-blue-600 flex items-center justify-center mb-3 md:mb-4 shadow-sm border border-blue-100/40 backdrop-blur-md group-hover:scale-110 group-hover:bg-blue-100/80 transition-all">
                  <BarChart className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1 md:mb-2 text-base md:text-lg group-hover:text-blue-600 transition-colors">Pauta Digital</h3>
                <ul className="hidden md:block text-xs text-slate-500 space-y-2 mb-2">
                  <li>Meta Ads</li>
                  <li>Google Ads</li>
                  <li>Estrategia Full Funnel</li>
                  <li>Reportes & KPIs</li>
                </ul>
                <div className="mt-2 md:mt-4 flex items-center text-slate-400 group-hover:text-blue-500 transition-colors">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

            {/* Tarjeta 3: Producción */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-10 left-6 md:bottom-[-20px] md:-left-20 z-20 cursor-pointer group"
              onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <div className="absolute -inset-2 bg-purple-400/20 rounded-3xl blur-xl group-hover:bg-purple-400/40 transition-colors duration-500"></div>
              <div className="bg-white/20 backdrop-blur-2xl p-4 md:p-5 rounded-[1.5rem] w-[160px] sm:w-[180px] md:w-[230px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white/30 relative overflow-hidden group-hover:border-purple-300/50 group-hover:shadow-[0_0_30px_rgba(236,72,153,0.4)] transition-all duration-300">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-purple-50/50 text-purple-600 flex items-center justify-center mb-3 md:mb-4 shadow-sm border border-purple-100/40 backdrop-blur-md group-hover:scale-110 group-hover:bg-purple-100/80 transition-all">
                  <Play className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1 md:mb-2 text-base md:text-lg leading-tight group-hover:text-purple-600 transition-colors">Producción<br className="hidden md:block" /> Audiovisual</h3>
                <ul className="hidden md:block text-xs text-slate-500 space-y-2 mb-2">
                  <li>Video & Fotografía</li>
                  <li>Edición Profesional</li>
                  <li>Contenido con IA</li>
                  <li>Guiones Virales</li>
                </ul>
                <div className="mt-2 md:mt-4 flex items-center text-slate-400 group-hover:text-pink-500 transition-colors">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Required CSS for ECG animation */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes dash {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}} />
    </section>
  );
}
