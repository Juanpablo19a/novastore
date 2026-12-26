import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const isAvailable = product.stock > 0;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col transition-all duration-200 hover:shadow-lg hover:shadow-slate-200/60 hover:-translate-y-0.5">
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={product.imageUrl || 'https://placehold.co/600x450/f1f5f9/64748b?text=Sin+Imagen'}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        {product.isFeatured && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            Destacado
          </span>
        )}
        {!isAvailable && (
          <div className="absolute inset-0 bg-slate-900/35 backdrop-blur-[1px] flex items-center justify-center">
            <span className="bg-white text-slate-900 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow">
              Agotado
            </span>
          </div>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {product.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              isAvailable
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
              }`}
            />
            {isAvailable ? 'Disponible' : 'Agotado'}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="text-[15px] font-semibold text-slate-900 leading-snug line-clamp-2 hover:text-emerald-700 transition-colors mb-1.5"
        >
          {product.name}
        </Link>

        <p className="text-xs text-slate-500 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
          <div>
            <p className="text-lg font-bold text-slate-900 tracking-tight">
              {formatPrice(product.price)}
            </p>
          </div>

          <button
            onClick={handleAdd}
            disabled={!isAvailable}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors ${
              isAvailable
                ? 'bg-slate-900 text-white hover:bg-emerald-600 active:scale-[0.98]'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>{isAvailable ? 'Agregar' : 'Sin stock'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
