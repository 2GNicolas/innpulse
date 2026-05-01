'use client';
import React, { useState } from 'react';
import { CheckCircle2, Code2, BarChart, Play, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services() {
  const [activeService, setActiveService] = useState<string | null>(null);

  const services = [
    {
      id: "desarrollo",
      title: "DESARROLLO",
      subtitle: "Creamos soluciones tecnológicas a la medida para optimizar, automatizar y escalar tu negocio.",
      icon: <Code2 className="w-10 h-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />,
      features: [
        "Aplicaciones web y móviles",
        "Ecommerce y sitios web",
        "Automatización de procesos",
        "Soporte y mantenimiento",
        "Gestión de redes sociales"
      ],
      expandedFeatures: [
        "Arquitectura Cloud Escalable",
        "Integración de APIs avanzadas",
        "Sistemas CRM/ERP a medida",
        "Consultoría Tecnológica"
      ],
      borderColor: "from-cyan-400/90 via-cyan-400/20 to-transparent",
      shadowGlow: "shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] group-hover:opacity-100 opacity-80",
      iconGlow: "rgba(34,211,238,0.6)",
      textColor: "text-cyan-400",
      iconBackFace: "bg-cyan-900 border-cyan-700/50",
      iconFrontFace: "bg-cyan-500/20 border-r-cyan-400/20 border-b-cyan-400/20",
    },
    {
      id: "pauta",
      title: "PAUTA DIGITAL",
      subtitle: "Estrategias y campañas que conectan con tu audiencia y generan crecimiento medible.",
      icon: <BarChart className="w-10 h-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />,
      features: [
        "Campañas en Meta, Google y más",
        "Estrategia Full Funnel",
        "Segmentación avanzada",
        "Optimización continua",
        "Reportes y KPIs claros"
      ],
      expandedFeatures: [
        "Remarketing Dinámico",
        "A/B Testing Continuo",
        "Auditoría de Cuentas Publicitarias",
        "Estrategias de Growth Hacking"
      ],
      borderColor: "from-blue-400/90 via-blue-400/20 to-transparent",
      shadowGlow: "shadow-[0_0_15px_rgba(52,211,153,0.3)] group-hover:shadow-[0_0_40px_rgba(52,211,153,0.6)] group-hover:opacity-100 opacity-80",
      iconGlow: "rgba(52, 60, 211, 0.6)",
      textColor: "text-blue-400",
      iconBackFace: "bg-blue-900 border-blue-700/50",
      iconFrontFace: "bg-blue-500/20 border-r-blue-400/20 border-b-blue-400/20",
    },
    {
      id: "audiovisual",
      title: "PRODUCCIÓN AUDIOVISUAL",
      subtitle: "Contenido que impacta, conecta y convierte con el poder de la IA y la creatividad.",
      icon: <Play className="w-10 h-10 text-white fill-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />,
      features: [
        "Imágenes y videos con IA",
        "Fotografía profesional",
        "Edición de video para redes",
        "Piezas publicitarias de alto nivel",
        "Guiones virales que venden"
      ],
      expandedFeatures: [
        "Animación 2D y 3D",
        "Locución y Voiceover Profesional",
        "Producción de Podcasts",
        "Cobertura de Eventos"
      ],
      borderColor: "from-purple-500/90 via-purple-500/20 to-transparent",
      shadowGlow: "shadow-[0_0_15px_rgba(217,70,239,0.3)] group-hover:shadow-[0_0_40px_rgba(217,70,239,0.6)] group-hover:opacity-100 opacity-80",
      iconGlow: "rgba(223, 37, 251, 0.6)",
      textColor: "text-purple-400",
      iconBackFace: "bg-purple-900 border-purple-700/50",
      iconFrontFace: "bg-purple-500/20 border-r-purple-400/20 border-b-purple-400/20",
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-600 text-xs font-semibold tracking-wider uppercase mb-6">
            NUESTROS SERVICIOS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Tres pilares para hacer <span className="text-emerald-500 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">crecer</span> tu negocio
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 lg:min-h-[650px] items-stretch"
        >
          {services.map((service, index) => {
            const isActive = activeService === service.id;
            const isExpandedMode = activeService !== null;
            const isCollapsed = isExpandedMode && !isActive;

            return (
              <motion.div 
                layout
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                onClick={() => isCollapsed && setActiveService(service.id)}
                className={`group relative flex flex-col transition-all duration-500 ease-in-out
                  ${isCollapsed ? 'lg:w-[100px] xl:w-[120px] cursor-pointer' : isActive ? 'lg:flex-[3]' : 'lg:flex-1'}
                  ${isCollapsed ? 'h-[100px] lg:h-auto' : 'h-auto lg:h-full'}
                `}
              >
                {/* === EFECTO DE NEÓN EN LOS BORDES === */}
                <div 
                  className={`absolute -inset-[2px] rounded-[32px] bg-gradient-to-br ${service.borderColor} z-0 transition-all duration-500 ${service.shadowGlow} ${isCollapsed ? 'opacity-40' : ''}`}
                ></div>
                
                {/* === TARJETA OSCURA PRINCIPAL === */}
                <div className={`relative bg-gradient-to-br from-[#101726] to-[#0a0f1c] rounded-[30px] flex z-10 border border-white/5 transition-colors duration-500 overflow-hidden w-full h-full
                  ${isCollapsed ? 'flex-row lg:flex-col items-center justify-center p-4 lg:p-6 lg:pt-10 gap-4 lg:gap-8' : 'flex-col p-8 lg:p-10'}
                  group-hover:bg-gradient-to-br group-hover:from-[#131b2c] group-hover:to-[#0a0f1c]
                `}>
                  
                  {/* 3D Glassmorphism Icon */}
                  <div className={`relative transition-all duration-500 
                    ${isCollapsed ? 'w-14 h-14 lg:w-16 lg:h-16 flex-shrink-0' : 'w-24 h-24 mb-10 mt-2 mx-auto sm:mx-0 group-hover:scale-110'}
                  `} style={{ perspective: '1200px' }}>
                    <div className={`relative w-full h-full transition-transform duration-500 ${isCollapsed ? '' : 'group-hover:rotate-x-[15deg] group-hover:rotate-y-[25deg]'}`} style={{ transformStyle: 'preserve-3d', transform: 'rotateX(20deg) rotateY(15deg)' }}>
                       {/* Sombra base del ícono 3D */}
                       <div className="absolute inset-0 rounded-[20px] bg-black/80 blur-xl" style={{ transform: 'translateZ(-25px) translateY(15px)' }}></div>
                       
                       {/* Parte trasera del ícono */}
                       <div className={`absolute inset-0 rounded-[20px] ${service.iconBackFace} border opacity-95`} style={{ transform: 'translateZ(-12px)' }}></div>
                       
                       {/* Cristal Frontal brillante */}
                       <div className={`absolute inset-0 rounded-[20px] ${service.iconFrontFace} backdrop-blur-md border-[1.5px] border-t-white/40 border-l-white/40 flex items-center justify-center shadow-[inset_0_2px_15px_rgba(255,255,255,0.2)]`} style={{ transform: 'translateZ(12px)', boxShadow: `0 0 35px ${service.iconGlow}, inset 0 2px 10px rgba(255,255,255,0.3)` }}>
                         <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-[18px] pointer-events-none"></div>
                         {service.icon}
                       </div>
                    </div>
                  </div>

                  {/* Title & Content Container */}
                  <div className={`flex flex-col flex-grow w-full ${isCollapsed ? 'justify-center items-start lg:items-center' : ''}`}>
                    <div className={`${isCollapsed ? 'flex items-center justify-start lg:justify-center w-full h-full' : ''}`}>
                      <h3 className={`font-bold text-white tracking-wide transition-all duration-500
                        ${isCollapsed ? 'text-lg lg:text-xl lg:[writing-mode:vertical-rl] lg:rotate-180 whitespace-nowrap m-0' : 'text-xl lg:text-2xl mb-4'}
                      `}>
                        {service.title}
                      </h3>
                    </div>

                    {!isCollapsed && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="flex-grow flex flex-col"
                      >
                        <p className="text-slate-300 mb-8 text-[15px] leading-relaxed min-h-[60px]">
                          {service.subtitle}
                        </p>

                        {/* Expandable Features Grid */}
                        {isActive ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 flex-grow">
                            {service.features.map((feature, i) => (
                              <div key={`feat-${i}`} className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className={`${service.textColor} mt-0.5 flex-shrink-0 drop-shadow-[0_0_5px_currentColor]`}>
                                  <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <span className="text-slate-200 text-sm font-medium">{feature}</span>
                              </div>
                            ))}
                            {service.expandedFeatures?.map((feature, i) => (
                              <div key={`exp-${i}`} className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className={`${service.textColor} mt-0.5 flex-shrink-0 drop-shadow-[0_0_5px_currentColor]`}>
                                  <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <span className="text-slate-200 text-sm font-medium">{feature}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="space-y-3.5 mb-10 flex-grow">
                            {service.features.map((feature, i) => (
                              <div key={i} className="flex items-start gap-3">
                                <div className={`${service.textColor} mt-0.5 flex-shrink-0 drop-shadow-[0_0_5px_currentColor]`}>
                                  <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <span className="text-slate-200 text-[15px]">{feature}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Action Button */}
                        {isActive ? (
                          <button 
                            onClick={(e) => { e.stopPropagation(); setActiveService(null); }}
                            className={`flex items-center gap-2 ${service.textColor} text-[15px] font-semibold group/btn w-fit mt-auto hover:text-white transition-colors drop-shadow-[0_0_8px_currentColor]`}
                          >
                            <ArrowRight className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform rotate-180" />
                            Volver
                          </button>
                        ) : (
                          <button 
                            onClick={(e) => { e.stopPropagation(); setActiveService(service.id); }}
                            className={`flex items-center gap-2 ${service.textColor} text-[15px] font-semibold group/btn w-fit mt-auto hover:text-white transition-colors drop-shadow-[0_0_8px_currentColor]`}
                          >
                            Ver más
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </button>
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
