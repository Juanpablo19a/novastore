import { ArrowDownRight, ShieldCheck, Truck, CreditCard } from 'lucide-react';

export default function Hero({ onExplore }) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Nueva Colección 2026
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Diseño y tecnología pensados para tu{' '}
              <span className="text-emerald-600">día a día</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Descubre nuestra selección curada de tecnología, ropa, accesorios y
              artículos para el hogar con envío rápido y pago seguro con Yape, Plin
              o tarjeta.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onExplore}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
              >
                Ver productos
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <a
                href="#categorias"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm px-6 py-3.5 rounded-xl border border-slate-200 transition-colors"
              >
                Explorar categorías
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-lg">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-medium text-slate-600">Envío rápido</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-medium text-slate-600">Compra segura</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-medium text-slate-600">Yape / Plin</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden bg-slate-100 aspect-[4/3] shadow-xl shadow-slate-200/70 border border-slate-200/60">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
                alt="Colección destacada NovaStore"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-xs font-medium text-white/80 uppercase tracking-wider">
                    Selección destacada
                  </p>
                  <p className="text-lg font-bold">Hasta 25% en productos tech</p>
                </div>
                <span className="bg-white/95 text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  En stock
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
