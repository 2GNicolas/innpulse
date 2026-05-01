import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-8 mb-16">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src="/images/logo.png" alt="Logo" width={100} height={100}/>
          <span className="text-xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              inn·
            </span><span className="text-foreground">pulse</span>
          </span>
            </div>
            <p className="text-slate-500 text-sm max-w-sm mb-6">
              Agencia de crecimiento digital que impulsa el crecimiento de pequeñas y medianas empresas a través de la innovación.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Navegación</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Servicios</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Trabajos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Empresa</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Nosotros</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Políticas de privacidad</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Servicios</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Desarrollo</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pauta Digital</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Producción Audiovisual</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <div>© 2024 Inn-pulse. Todos los derechos reservados.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Términos</a>
            <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
