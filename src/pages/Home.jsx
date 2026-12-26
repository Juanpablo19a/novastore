import { useState, useEffect, useMemo } from 'react';
import { ArrowUpDown, PackageSearch, AlertCircle } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';
import { fetchProducts } from '../services/productService';
import { CATEGORIES } from '../data/mockData';
import { isFirebaseConfigured } from '../lib/firebase';

export default function Home({ searchQuery, onSearchChange }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProducts()
      .then((data) => {
        if (active) {
          setProducts(data);
          setError('');
        }
      })
      .catch((err) => {
        console.error(err);
        if (active) setError('No pudimos cargar los productos. Intenta nuevamente.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const availableCategories = useMemo(() => {
    const dynamic = Array.from(
      new Set(products.map((p) => (p.category || '').trim()).filter(Boolean))
    );
    if (dynamic.length === 0) return CATEGORIES;
    return ['Todos', ...dynamic];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleExplore = () => {
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {!isFirebaseConfigured && (
        <div className="bg-amber-50 border-b border-amber-200/80 px-4 py-2 text-center text-xs font-medium text-amber-800">
          Modo demostración activo — mostrando productos de prueba (configura tus credenciales de Firebase en <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">.env</code> para conectar tu base de datos real).
        </div>
      )}

      <Hero onExplore={handleExplore} />

      <section
        id="catalogo"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        {/* Header & Controls */}
        <div
          id="categorias"
          className="scroll-mt-24 flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Nuestro Catálogo
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {loading
                ? 'Cargando productos...'
                : `${filteredProducts.length} ${
                    filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'
                  }`}
              {searchQuery.trim() && (
                <span>
                  {' '}
                  para <strong className="text-slate-700">"{searchQuery.trim()}"</strong>
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Sort Select */}
            <div className="relative inline-flex items-center">
              <ArrowUpDown className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Ordenar productos"
                className="appearance-none bg-white border border-slate-200 rounded-xl pl-9 pr-8 py-2 text-sm font-medium text-slate-700 hover:border-slate-300 focus:border-slate-400 outline-none transition-colors cursor-pointer"
              >
                <option value="featured">Destacados primero</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          {availableCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Content */}
        {loading ? (
          <ProductSkeleton count={8} />
        ) : error ? (
          <div className="bg-white rounded-2xl border border-red-200 p-10 text-center">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <p className="text-base font-semibold text-slate-900 mb-1">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-3 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
            >
              Reintentar
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <PackageSearch className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Sin resultados
            </h3>
            <p className="text-sm text-slate-500 mb-5">
              No encontramos productos que coincidan con tu búsqueda o categoría seleccionada.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                onSearchChange('');
              }}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-emerald-600 transition-colors"
            >
              Ver todos los productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
