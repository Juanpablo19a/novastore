import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingCart,
  Minus,
  Plus,
  CheckCircle2,
  XCircle,
  Truck,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { fetchProductById, fetchProducts } from '../services/productService';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, openDrawer } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLoading(true);
    setQuantity(1);

    Promise.all([fetchProductById(id), fetchProducts()])
      .then(([found, all]) => {
        if (!active) return;
        setProduct(found);
        if (found) {
          const sameCategory = all
            .filter((p) => p.category === found.category && p.id !== found.id)
            .slice(0, 4);
          setRelated(sameCategory);
        } else {
          setRelated([]);
        }
      })
      .catch((err) => {
        console.error(err);
        if (active) setProduct(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        <div className="h-5 w-36 bg-slate-200 rounded mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="aspect-square bg-slate-200 rounded-3xl" />
          <div className="space-y-4 py-4">
            <div className="h-5 w-24 bg-slate-200 rounded-full" />
            <div className="h-9 w-3/4 bg-slate-200 rounded" />
            <div className="h-8 w-32 bg-slate-200 rounded" />
            <div className="space-y-2 pt-4">
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-5/6 bg-slate-100 rounded" />
              <div className="h-4 w-2/3 bg-slate-100 rounded" />
            </div>
            <div className="h-12 w-full bg-slate-200 rounded-xl mt-8" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
          Producto no encontrado
        </h1>
        <p className="text-slate-500 mb-6">
          El producto que buscas no existe o fue retirado del catálogo.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-emerald-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const isAvailable = product.stock > 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    openDrawer();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Breadcrumb */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al catálogo
      </Link>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-8 lg:p-10 shadow-sm">
        {/* Image */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/60">
            <img
              src={product.imageUrl || 'https://placehold.co/800x800/f1f5f9/64748b?text=Sin+Imagen'}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.isFeatured && (
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                Producto destacado
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              {product.category}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                isAvailable
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-red-50 text-red-700'
              }`}
            >
              {isAvailable ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Stock disponible ({product.stock})
                </>
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5" />
                  Agotado
                </>
              )}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            {product.name}
          </h1>

          <p className="text-3xl font-extrabold text-slate-900 mb-6">
            {formatPrice(product.price)}
          </p>

          <p className="text-base text-slate-600 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Quantity & CTA */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="inline-flex items-center justify-between border border-slate-200 rounded-xl bg-slate-50 px-2 sm:w-36">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={!isAvailable || quantity <= 1}
                aria-label="Disminuir cantidad"
                className="p-3 text-slate-600 hover:text-slate-900 disabled:opacity-40"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-base font-bold text-slate-900">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={!isAvailable || quantity >= product.stock}
                aria-label="Aumentar cantidad"
                className="p-3 text-slate-600 hover:text-slate-900 disabled:opacity-40"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={!isAvailable}
              className={`flex-1 inline-flex items-center justify-center gap-2 font-semibold text-sm py-3.5 px-6 rounded-xl transition-all ${
                isAvailable
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm active:scale-[0.99]'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              {isAvailable ? 'Agregar al carrito' : 'Sin stock disponible'}
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-slate-100">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50">
              <Truck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-slate-900">Envío coordinado</p>
                <p className="text-xs text-slate-500">Entrega rápida a domicilio o recojo</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-slate-900">Garantía de calidad</p>
                <p className="text-xs text-slate-500">Compra protegida y soporte directo</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Productos relacionados
            </h2>
            <Link
              to="/"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Ver todos
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
