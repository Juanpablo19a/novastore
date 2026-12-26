import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Store,
  Search,
  ShoppingBag,
  Shield,
  Menu,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ searchQuery, onSearchChange }) {
  const { totalItems, openDrawer } = useCart();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchInput = (value) => {
    onSearchChange(value);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => onSearchChange('')}
            className="flex items-center gap-2 text-slate-900 font-extrabold text-lg tracking-tight shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shadow-sm">
              <Store className="w-4.5 h-4.5" />
            </span>
            <span>NovaStore</span>
          </Link>

          {/* Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-slate-900 transition-colors"
            >
              Inicio
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('catalogo')}
              className="hover:text-slate-900 transition-colors"
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('categorias')}
              className="hover:text-slate-900 transition-colors"
            >
              Categorías
            </button>
          </nav>

          {/* Search Bar (Desktop) */}
          <div className="hidden sm:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder="Buscar productos..."
              aria-label="Buscar productos"
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100/80 hover:bg-slate-100 focus:bg-white border border-transparent focus:border-slate-300 rounded-xl outline-none transition-all text-slate-900 placeholder:text-slate-400"
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to={user ? '/admin' : '/admin/login'}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Abrir carrito (${totalItems} productos)`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 text-white hover:bg-emerald-600 transition-colors shadow-sm"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-white">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menú"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="sm:hidden pb-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder="Buscar productos..."
              aria-label="Buscar productos"
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 focus:bg-white border border-transparent focus:border-slate-300 rounded-xl outline-none transition-all text-slate-900 placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 animate-fade-in">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Inicio
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection('catalogo')}
            className="w-full text-left block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Catálogo
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('categorias')}
            className="w-full text-left block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Categorías
          </button>
          <Link
            to={user ? '/admin' : '/admin/login'}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-900 bg-slate-100 mt-2"
          >
            <Shield className="w-4 h-4" />
            Panel Admin
          </Link>
        </div>
      )}
    </header>
  );
}
