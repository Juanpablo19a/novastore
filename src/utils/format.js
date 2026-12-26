import { STORE_WHATSAPP } from '../lib/firebase';

export const formatPrice = (amount) => {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(num);
};

export const formatDate = (value) => {
  if (!value) return '-';
  let date;
  if (typeof value === 'object' && typeof value.toDate === 'function') {
    date = value.toDate();
  } else {
    date = new Date(value);
  }
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const buildWhatsAppOrderUrl = (order) => {
  const lines = [
    `*Nuevo Pedido - NovaStore*`,
    `N° de pedido: *${order.id}*`,
    ``,
    `*Cliente:* ${order.customerName}`,
    `*Teléfono:* ${order.customerPhone}`,
    `*Dirección:* ${order.customerAddress}`,
    `*Método de pago:* ${order.paymentMethod}`,
    ``,
    `*Productos:*`,
    ...order.items.map(
      (item) => `• ${item.quantity}x ${item.name} (${formatPrice(item.price * item.quantity)})`
    ),
    ``,
    `*Total:* ${formatPrice(order.total)}`,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  const cleanPhone = String(STORE_WHATSAPP).replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
};
