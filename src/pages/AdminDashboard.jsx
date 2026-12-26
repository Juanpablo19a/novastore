import { useState, useEffect, useMemo } from 'react';
import {
  Package,
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  X,
  Star,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../services/productService';
import { fetchOrders, updateOrderStatus } from '../services/orderService';
import {
  PRODUCT_CATEGORIES,
  ORDER_STATUSES,
  INITIAL_MOCK_PRODUCTS,
} from '../data/mockData';
import { formatPrice, formatDate } from '../utils/format';

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: PRODUCT_CATEGORIES[0],
  customCategory: '',
  imageUrl: '',
  isFeatured: false,
};

const STATUS_BADGE = {
  Pendiente: 'bg-amber-50 text-amber-700 border-amber-200',
  Pagado: 'bg-blue-50 text-blue-700 border-blue-200',
  Enviado: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default function AdminDashboard() {
  const { user, logout, isFirebaseConfigured } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const categoryOptions = useMemo(() => {
    const unique = new Set([
      ...PRODUCT_CATEGORIES,
      ...products.map((p) => (p.category || '').trim()).filter(Boolean),
    ]);
    return Array.from(unique);
  }, [products]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [prods, ords] = await Promise.all([fetchProducts(), fetchOrders()]);
      setProducts(prods);
      setOrders(ords);
    } catch (err) {
      console.error(err);
      showToast('Error cargando datos del panel', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      stock: String(product.stock),
      category: product.category,
      customCategory: '',
      imageUrl: product.imageUrl || '',
      isFeatured: Boolean(product.isFeatured),
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setForm(EMPTY_FORM);
  };

  const handleSeedProducts = async () => {
    setSeeding(true);
    try {
      const existingNames = new Set(
        products.map((p) => p.name.trim().toLowerCase())
      );
      const toCreate = INITIAL_MOCK_PRODUCTS.filter(
        (p) => !existingNames.has(p.name.trim().toLowerCase())
      );

      if (toCreate.length === 0) {
        showToast('Todos los productos de ejemplo ya están cargados', 'info');
        return;
      }

      for (const product of toCreate) {
        await createProduct(product);
      }

      const updated = await fetchProducts();
      setProducts(updated);
      showToast(`${toCreate.length} productos de ejemplo agregados`, 'success');
    } catch (err) {
      console.error(err);
      showToast('No se pudieron cargar los productos de ejemplo', 'error');
    } finally {
      setSeeding(false);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      showToast('El nombre del producto es obligatorio', 'error');
      return;
    }

    const finalCategory = form.customCategory.trim() || form.category.trim();
    if (!finalCategory) {
      showToast('Selecciona o escribe una categoría', 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: form.price,
        stock: form.stock,
        category: finalCategory,
        imageUrl: form.imageUrl,
        isFeatured: form.isFeatured,
      };
      if (editingProduct) {
        await updateProduct(editingProduct.id, payload);
        showToast('Producto actualizado correctamente', 'success');
      } else {
        await createProduct(payload);
        showToast('Producto creado correctamente', 'success');
      }
      closeModal();
      const updated = await fetchProducts();
      setProducts(updated);
    } catch (err) {
      console.error(err);
      showToast('No se pudo guardar el producto', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `¿Eliminar "${product.name}"? Esta acción no se puede deshacer.`
    );
    if (!confirmed) return;

    try {
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      showToast('Producto eliminado', 'info');
    } catch (err) {
      console.error(err);
      showToast('No se pudo eliminar el producto', 'error');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      showToast(`Estado actualizado a "${newStatus}"`, 'success');
    } catch (err) {
      console.error(err);
      showToast('No se pudo actualizar el estado del pedido', 'error');
    }
  };

  const handleLogout = async () => {
    await logout();
    showToast('Sesión cerrada', 'info');
  };

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Panel de Administración
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Conectado como <span className="font-medium text-slate-700">{user?.email}</span>
            {!isFirebaseConfigured && (
              <span className="ml-2 inline-block text-[11px] font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                Modo Demo
              </span>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Cerrar sesión
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Productos
          </p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{products.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Pedidos
          </p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">{orders.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Ventas Registradas
          </p>
          <p className="text-3xl font-extrabold text-emerald-600 mt-1">
            {formatPrice(totalRevenue)}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="inline-flex p-1 rounded-xl bg-slate-200/70 self-start">
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'products'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Package className="w-4 h-4" />
            Productos ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Pedidos ({orders.length})
          </button>
        </div>

        {activeTab === 'products' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSeedProducts}
              disabled={seeding}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-700 text-sm font-semibold transition-colors"
            >
              {seeding && <Loader2 className="w-4 h-4 animate-spin" />}
              Cargar 12 productos demo
            </button>
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Agregar producto
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 flex items-center justify-center">
          <Loader2 className="w-7 h-7 animate-spin text-slate-400" />
        </div>
      ) : activeTab === 'products' ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Producto</th>
                  <th className="py-3.5 px-4">Categoría</th>
                  <th className="py-3.5 px-4">Precio</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500">
                      No hay productos registrados todavía.
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              product.imageUrl ||
                              'https://placehold.co/80x80/f1f5f9/64748b?text=IMG'
                            }
                            alt={product.name}
                            className="w-11 h-11 rounded-lg object-cover bg-slate-100 border border-slate-200/70 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate max-w-[240px] flex items-center gap-1.5">
                              {product.name}
                              {product.isFeatured && (
                                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                              )}
                            </p>
                            <p className="text-xs text-slate-400 truncate max-w-[240px]">
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">
                        {formatPrice(product.price)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            product.stock > 0
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {product.stock > 0 ? `${product.stock} uds.` : 'Agotado'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            aria-label={`Editar ${product.name}`}
                            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product)}
                            aria-label={`Eliminar ${product.name}`}
                            className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Pedido / Fecha</th>
                  <th className="py-3.5 px-4">Cliente</th>
                  <th className="py-3.5 px-4">Productos</th>
                  <th className="py-3.5 px-4">Total</th>
                  <th className="py-3.5 px-4">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500">
                      Aún no se han registrado pedidos.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/70 align-top">
                      <td className="py-4 px-4">
                        <p className="font-mono text-xs font-bold text-slate-900">
                          {order.id}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {formatDate(order.createdAt)}
                        </p>
                        <span className="inline-block mt-1 text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="py-4 px-4 min-w-[200px]">
                        <p className="font-semibold text-slate-900">{order.customerName}</p>
                        <p className="text-xs text-slate-500">{order.customerPhone}</p>
                        <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                          {order.customerAddress}
                        </p>
                      </td>
                      <td className="py-4 px-4 min-w-[220px]">
                        <ul className="space-y-1 text-xs text-slate-700">
                          {(order.items || []).map((item, idx) => (
                            <li key={`${item.id}-${idx}`}>
                              <span className="font-semibold">{item.quantity}x</span>{' '}
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-4 px-4 font-bold text-slate-900 whitespace-nowrap">
                        {formatPrice(order.total)}
                      </td>
                      <td className="py-4 px-4">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          aria-label={`Cambiar estado del pedido ${order.id}`}
                          className={`text-xs font-semibold px-3 py-1.5 rounded-lg border outline-none cursor-pointer ${
                            STATUS_BADGE[order.status] || STATUS_BADGE.Pendiente
                          }`}
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status} className="bg-white text-slate-900">
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Create/Edit Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
            onClick={closeModal}
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                {editingProduct ? 'Editar producto' : 'Nuevo producto'}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Cerrar modal"
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveProduct}
              className="p-6 space-y-4 overflow-y-auto"
            >
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Nombre
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ej. Audífonos Studio Pro"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Descripción
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe las características principales del producto..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Precio (S/)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="199.90"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Stock
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    placeholder="10"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="product-category-select"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Categoría existente
                  </label>
                  <select
                    id="product-category-select"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm"
                  >
                    {categoryOptions.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="product-category-custom"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Nueva categoría (opcional)
                  </label>
                  <input
                    id="product-category-custom"
                    type="text"
                    value={form.customCategory}
                    onChange={(e) =>
                      setForm({ ...form, customCategory: e.target.value })
                    }
                    placeholder="Ej. Calzado, Gaming..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm"
                  />
                </div>
              </div>
              <p className="text-[11px] text-slate-400 -mt-2">
                Si dejas vacío el campo de nueva categoría, se usará la seleccionada en el combo box.
              </p>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  URL de la imagen
                </label>
                <input
                  type="url"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 outline-none text-sm"
                />
              </div>

              <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  className="w-4 h-4 rounded accent-slate-900"
                />
                <span className="text-sm font-medium text-slate-700">
                  Marcar como producto destacado
                </span>
              </label>

              <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingProduct ? 'Guardar cambios' : 'Crear producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
