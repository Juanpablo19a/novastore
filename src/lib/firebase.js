import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const isPlaceholder = (value) =>
  !value ||
  typeof value !== 'string' ||
  value.trim() === '' ||
  value.includes('tu_') ||
  value.includes('your_');

export const isFirebaseConfigured =
  !isPlaceholder(firebaseConfig.apiKey) &&
  !isPlaceholder(firebaseConfig.authDomain) &&
  !isPlaceholder(firebaseConfig.projectId) &&
  !isPlaceholder(firebaseConfig.appId);

export const isStorageConfigured =
  isFirebaseConfigured && !isPlaceholder(firebaseConfig.storageBucket);

let app = null;
let db = null;
let auth = null;
let storage = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    if (isStorageConfigured) {
      storage = getStorage(app);
    }
  } catch (error) {
    console.warn('Error inicializando Firebase. Se usará el modo de prueba.', error);
  }
}

export { app, db, auth, storage };
export const STORE_WHATSAPP = import.meta.env.VITE_STORE_WHATSAPP || '51999999999';
