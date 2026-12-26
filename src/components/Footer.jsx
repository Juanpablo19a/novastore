import { Link } from 'react-router-dom';
import { Store, Shield, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2 text-slate-900 font-extrabold text-lg tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                <Store className="w-4.5 h-4.5" />
              </span>
              NovaStore
            </Link>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Tienda online moderna construida con React, Vite, Tailwind CSS y Firebase.
              Proyecto demostrativo listo para producción y portafolio profesional.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Navegación
            </h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <Link to="/" className="hover:text-slate-900 transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/#catalogo" className="hover:text-slate-900 transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-slate-900 transition-colors">
                  Finalizar compra
                </Link>
              </li>
              <li>
                <Link to="/admin" className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors">
                  <Shield className="w-3.5 h-3.5" />
                  Panel Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Contacto
            </h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                hola@novastore.pe
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                Lima, Perú
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} NovaStore. Todos los derechos reservados.</p>
          <p>Hecho con React, Tailwind CSS &amp; Firebase</p>
        </div>
      </div>
    </footer>
  );
}
