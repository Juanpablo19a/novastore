import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { INITIAL_MOCK_PRODUCTS } from '../data/mockData';

const MOCK_PRODUCTS_KEY = 'novastore_mock_products_v1';

const getMockProducts = () => {
  try {
    const saved = localStorage.getItem(MOCK_PRODUCTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  localStorage.setItem(MOCK_PRODUCTS_KEY, JSON.stringify(INITIAL_MOCK_PRODUCTS));
  return INITIAL_MOCK_PRODUCTS;
};

const saveMockProducts = (products) => {
  localStorage.setItem(MOCK_PRODUCTS_KEY, JSON.stringify(products));
};

const normalizeProduct = (id, data) => ({
  id,
  name: data.name || '',
  description: data.description || '',
  price: Number(data.price) || 0,
  stock: Number(data.stock) || 0,
  category: data.category || 'Accesorios',
  imageUrl: data.imageUrl || '',
  isFeatured: Boolean(data.isFeatured),
  createdAt: data.createdAt || null,
});

export async function fetchProducts() {
  if (!isFirebaseConfigured || !db) {
    // Pequeño delay para apreciar los skeleton loaders en modo demo
    await new Promise((res) => setTimeout(res, 250));
    return getMockProducts().sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );
  }

  const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => normalizeProduct(d.id, d.data()));
}

export async function fetchProductById(id) {
  if (!isFirebaseConfigured || !db) {
    await new Promise((res) => setTimeout(res, 200));
    return getMockProducts().find((p) => p.id === id) || null;
  }

  const snapshot = await getDoc(doc(db, 'products', id));
  if (!snapshot.exists()) return null;
  return normalizeProduct(snapshot.id, snapshot.data());
}

export async function createProduct(productData) {
  const payload = {
    name: productData.name.trim(),
    description: productData.description.trim(),
    price: Number(productData.price),
    stock: Math.max(0, Math.floor(Number(productData.stock))),
    category: productData.category,
    imageUrl: productData.imageUrl.trim(),
    isFeatured: Boolean(productData.isFeatured),
  };

  if (!isFirebaseConfigured || !db) {
    const products = getMockProducts();
    const newProduct = {
      id: `prod-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    saveMockProducts([newProduct, ...products]);
    return newProduct;
  }

  const docRef = await addDoc(collection(db, 'products'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...payload, createdAt: new Date().toISOString() };
}

export async function updateProduct(id, productData) {
  const payload = {
    name: productData.name.trim(),
    description: productData.description.trim(),
    price: Number(productData.price),
    stock: Math.max(0, Math.floor(Number(productData.stock))),
    category: productData.category,
    imageUrl: productData.imageUrl.trim(),
    isFeatured: Boolean(productData.isFeatured),
  };

  if (!isFirebaseConfigured || !db) {
    const products = getMockProducts();
    const updated = products.map((p) => (p.id === id ? { ...p, ...payload } : p));
    saveMockProducts(updated);
    return { id, ...payload };
  }

  await updateDoc(doc(db, 'products', id), payload);
  return { id, ...payload };
}

export async function deleteProduct(id) {
  if (!isFirebaseConfigured || !db) {
    const products = getMockProducts().filter((p) => p.id !== id);
    saveMockProducts(products);
    return;
  }

  await deleteDoc(doc(db, 'products', id));
}
