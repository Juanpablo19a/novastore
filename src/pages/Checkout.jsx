import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Loader2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { createOrder } from '../services/orderService';
import { PAYMENT_METHODS } from '../data/mockData';
import { formatPrice, buildWhatsAppOrderUrl } from '../utils/format';

export default function Checkout() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    paymentMethod: 'Yape',
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (form.customerName.trim().length < 2) {
      showToast('Ingresa tu nombre completo', 'error');
      return;
    }
    if (form.customerPhone.trim().length < 6) {
      showToast('Ingresa un teléfono o WhatsApp válido', 'error');
      return;
    }
    if (form.customerAddress.trim().length < 5) {
      showToast('Ingresa una dirección de envío válida', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const order = await createOrder({
        ...form,
        items,
        total: subtotal,
      });
      setConfirmedOrder(order);
      clearCart();
      showToast('¡Pedido confirmado con éxito!', 'success');
    } catch (err) {
      console.error(err);
      showToast('No se pudo registrar el pedido. Intenta nuevamente.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    const whatsappUrl = buildWhatsAppOrderUrl(confirmedOrder);
    return (
      <div className="max-w-2xl mx-auto px-4 py-14 sm:py-20">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
            ¡Pedido registrado!
          </h1>
          <p className="text-slate-600 mb-6">
            Gracias por tu compra, <strong className="text-slate-900">{confirmedOrder.customerName}</strong>.
            Hemos recibido tu solicitud correctamente.
          </p>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-left space-y-2.5 mb-8">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">N° de pedido</span>
              <span className="font-mono font-bold text-slate-900">{confirmedOrder.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Método de pago</span>
              <span className="font-semibold text-slate-900">{confirmedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Teléfono</span>
              <span className="font-medium text-slate-900">{confirmedOrder.customerPhone}</span>
            </div>
            <div className="flex justify-between text-sm gap-4">
              <span className="text-slate-500 shrink-0">Dirección</span>
              <span className="font-medium text-slate-900 text-right">
                {confirmedOrder.customerAddress}
              </span>
            </div>
            <div className="pt-2.5 border-t border-slate-200 flex justify-between text-base font-bold text-slate-900">
              <span>Total</span>
              <span>{formatPrice(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-sm"
            >
              <MessageCircle className="w-4.5 h-4.5" />
              Enviar resumen por WhatsApp
            </a>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
            >
              Seguir comprando
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8 text-slate-400" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
          Tu carrito está vacío
        </h1>
        <p className="text-slate-500 mb-6">
          Agrega productos antes de continuar con el checkout.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-emerald-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Ir al catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Seguir comprando
      </Link>

      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
        Finalizar Compra
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-sm"
        >
          <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
            Datos de envío y pago
          </h2>

          <div>
            <label
              htmlFor="customerName"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Nombre completo
            </label>
            <input
              id="customerName"
              name="customerName"
              type="text"
              required
              value={form.customerName}
              onChange={handleChange}
              placeholder="Ej. Ana Torres"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="customerPhone"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Teléfono / WhatsApp
            </label>
            <input
              id="customerPhone"
              name="customerPhone"
              type="tel"
              required
              value={form.customerPhone}
              onChange={handleChange}
              placeholder="Ej. 987 654 321"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="customerAddress"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              Dirección de envío
            </label>
            <textarea
              id="customerAddress"
              name="customerAddress"
              rows={3}
              required
              value={form.customerAddress}
              onChange={handleChange}
              placeholder="Av. Principal 123, Dpto 402, Distrito / Ciudad"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm transition-colors resize-none"
            />
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-700 mb-2">
              Método de pago referencial
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PAYMENT_METHODS.map((method) => {
                const selected = form.paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, paymentMethod: method }))}
                    className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-all ${
                      selected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {method}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Coordinaremos la confirmación de pago directamente después de registrar tu pedido.
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-sm py-3.5 px-6 rounded-xl transition-colors shadow-sm"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Registrando pedido...
              </>
            ) : (
              <>Confirmar pedido ({formatPrice(subtotal)})</>
            )}
          </button>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100 mb-4">
            Resumen del pedido
          </h2>

          <ul className="divide-y divide-slate-100 mb-5">
            {items.map((item) => (
              <li key={item.id} className="py-3.5 flex gap-3.5">
                <img
                  src={item.imageUrl || 'https://placehold.co/120x120/f1f5f9/64748b?text=IMG'}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover bg-slate-100 border border-slate-200/70 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                      {item.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Eliminar ${item.name}`}
                      className="text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500">{formatPrice(item.price)} c/u</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-slate-600 hover:text-slate-900"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-slate-600 hover:text-slate-900"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-slate-200 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-medium text-slate-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Envío</span>
              <span className="font-medium text-emerald-600">A coordinar</span>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between text-lg font-extrabold text-slate-900">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
