'use client';
import React from 'react';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contacto" className="bg-white pb-24">
      <div className="container mx-auto px-6">
        
        {/* CTA Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 rounded-[2rem] p-10 md:p-16 mb-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between"
        >
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-12 translate-x-20 mix-blend-overlay"></div>
          <div className="relative z-10 max-w-xl text-white mb-8 md:mb-0">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">¿Listo para impulsar tu negocio?</h2>
            <p className="text-white/90 text-lg">Hablemos de tu proyecto y llevémoslo al siguiente nivel.</p>
          </div>
          <button className="relative z-10 bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-full font-medium transition-all shadow-xl flex items-center gap-2 group whitespace-nowrap">
            Hablemos ahora
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Contact Form & Info */}
        <div className="grid lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-600 text-xs font-semibold tracking-wider uppercase mb-6">
              CONTÁCTANOS
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Hablemos de tu proyecto</h2>
            <p className="text-slate-600 mb-12 max-w-md">
              Cuéntanos sobre tu negocio y te ayudaremos a encontrar la mejor solución digital.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">WhatsApp</div>
                  <div className="font-medium text-slate-900">+57 300 123 4567</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Email</div>
                  <div className="font-medium text-slate-900">hola@inn-pulse.com</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Ubicación</div>
                  <div className="font-medium text-slate-900">Bogotá, Colombia</div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              {['ig', 'in', 'tk', 'yt'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors">
                  <span className="uppercase text-xs font-bold">{social}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200"
          >
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Nombre completo</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Correo electrónico</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Empresa</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Cuéntanos sobre tu proyecto</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white resize-none"></textarea>
              </div>
              <button type="button" className="w-full bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 group">
                Enviar mensaje
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
