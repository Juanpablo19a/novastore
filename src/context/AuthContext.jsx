import { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../lib/firebase';

const AuthContext = createContext(null);
const DEMO_AUTH_KEY = 'novastore_demo_admin_v1';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      try {
        const saved = localStorage.getItem(DEMO_AUTH_KEY);
        if (saved) setUser(JSON.parse(saved));
      } catch {
        setUser(null);
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      // Modo demo: acepta cualquier email válido y contraseña >= 6 caracteres
      if (!email.trim() || password.length < 6) {
        const err = new Error('Ingresa un correo válido y una contraseña de al menos 6 caracteres.');
        err.code = 'auth/invalid-credential';
        throw err;
      }
      const demoUser = {
        uid: 'demo-admin',
        email: email.trim(),
        isDemo: true,
      };
      localStorage.setItem(DEMO_AUTH_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      return demoUser;
    }

    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    return credential.user;
  };

  const logout = async () => {
    if (!isFirebaseConfigured || !auth) {
      localStorage.removeItem(DEMO_AUTH_KEY);
      setUser(null);
      return;
    }
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isFirebaseConfigured }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
