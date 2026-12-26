import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { INITIAL_MOCK_ORDERS } from '../data/mockData';

const MOCK_ORDERS_KEY = 'novastore_mock_orders_v1';

const getMockOrders = () => {
  try {
    const saved = localStorage.getItem(MOCK_ORDERS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  localStorage.setItem(MOCK_ORDERS_KEY, JSON.stringify(INITIAL_MOCK_ORDERS));
  return INITIAL_MOCK_ORDERS;
};

const saveMockOrders = (orders) => {
  localStorage.setItem(MOCK_ORDERS_KEY, JSON.stringify(orders));
};

export async function createOrder(orderData) {
  const payload = {
    customerName: orderData.customerName.trim(),
    customerPhone: orderData.customerPhone.trim(),
    customerAddress: orderData.customerAddress.trim(),
    paymentMethod: orderData.paymentMethod,
    items: orderData.items.map((item) => ({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      quantity: Number(item.quantity),
      imageUrl: item.imageUrl || '',
    })),
    total: Number(orderData.total),
    status: 'Pendiente',
  };

  if (!isFirebaseConfigured || !db) {
    const orders = getMockOrders();
    const orderNumber = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderNumber,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    saveMockOrders([newOrder, ...orders]);
    return newOrder;
  }

  const docRef = await addDoc(collection(db, 'orders'), {
    ...payload,
    createdAt: serverTimestamp(),
  });

  return {
    id: docRef.id,
    ...payload,
    createdAt: new Date().toISOString(),
  };
}

export async function fetchOrders() {
  if (!isFirebaseConfigured || !db) {
    await new Promise((res) => setTimeout(res, 200));
    return getMockOrders().sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );
  }

  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

export async function updateOrderStatus(orderId, status) {
  if (!isFirebaseConfigured || !db) {
    const orders = getMockOrders().map((o) =>
      o.id === orderId ? { ...o, status } : o
    );
    saveMockOrders(orders);
    return;
  }

  await updateDoc(doc(db, 'orders', orderId), { status });
}
