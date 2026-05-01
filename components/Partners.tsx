import React from 'react';

export default function Partners() {
  const partners = [
    { id: 1, name: "Natura Cosméticos" },
    { id: 2, name: "FitZone Gym" },
    { id: 3, name: "La Molina Café" },
    { id: 4, name: "SmartHome Tech" },
    { id: 5, name: "Vitales Alimentos" },
    { id: 6, name: "Grupo Expansión" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-8">Empresas que confían en nosotros</h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-70">
              {partners.map(partner => (
                <div key={partner.id} className="font-bold text-slate-400 text-center text-sm md:text-base flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">❖</div>
                  <span className="leading-tight">{partner.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-slate-50 border border-slate-200 p-8 rounded-3xl relative">
              <div className="text-4xl text-purple-200 absolute top-4 left-4 font-serif">"</div>
              <p className="text-slate-700 relative z-10 mb-6 italic text-sm">
                Inn-pulse entendió nuestras necesidades y nos ayudó a crecer como nunca imaginamos. Su enfoque en innovación y resultados hace la diferencia.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-300 overflow-hidden">
                  <img src="https://i.pravatar.cc/150?img=5" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">María Fernanda López</div>
                  <div className="text-slate-500 text-xs">Gerente de Marketing, Natura Cosméticos</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
