# NovaStore — Tienda Online Moderna (React + Vite + Tailwind + Firebase)

E-commerce moderno, rápido y responsivo listo para portafolio profesional y despliegue gratuito en **Vercel**.

## Características

- **Catálogo interactivo** con filtros por categoría, búsqueda en tiempo real y ordenamiento por precio.
- **Detalle de producto** (`/product/:id`) con selector de cantidad, indicador de stock y productos relacionados.
- **Carrito deslizable (Drawer)** gestionado con React Context API y persistencia automática en `localStorage`.
- **Checkout sencillo** (`/checkout`) con métodos de pago referenciales (Yape, Plin, Tarjeta, Contraentrega), registro de pedido en Cloud Firestore y botón opcional para **enviar resumen por WhatsApp**.
- **Panel de Administrador** (`/admin`) protegido con Firebase Authentication (Email/Password) con CRUD completo de productos y gestión de estados de pedidos (`Pendiente` / `Pagado` / `Enviado`).
- **Modo demostración automático**: si aún no configuras las credenciales de Firebase en `.env`, la tienda funciona con datos de prueba en `localStorage` para que puedas previsualizar todo inmediatamente sin errores.
- **UX pulida**: skeleton loaders, notificaciones tipo toast y diseño responsivo en modo claro.

---

## Instalación local

```bash
npm install
npm run dev
```

Abre la URL local que muestre Vite (normalmente `http://localhost:5173`).

---

## 1. Crear el proyecto en Firebase Console y activar Firestore y Auth

1. Ingresa a [Firebase Console](https://console.firebase.google.com/) y haz clic en **Crear un proyecto**.
2. Ponle un nombre (ej. `novastore-ecommerce`) y completa el asistente (Google Analytics es opcional).
3. En el menú lateral, ve a **Compilación → Cloud Firestore**:
   - Haz clic en **Crear base de datos**.
   - Elige la ubicación más cercana (ej. `southamerica-east1` o `us-central1`).
   - Inicia en **modo producción** (luego pegaremos nuestras reglas de seguridad).
4. En el menú lateral, ve a **Compilación → Authentication**:
   - Haz clic en **Comenzar**.
   - En la pestaña **Sign-in method**, activa **Correo electrónico/contraseña** y guarda los cambios.
5. Ve a **Configuración del proyecto** (ícono de engranaje) → pestaña **General** → **Tus apps** → ícono web (`</>`):
   - Registra tu app web (ej. `novastore-web`).
   - Copia los valores de `firebaseConfig`.
6. En la raíz de este proyecto, duplica `.env.example` como `.env` y completa tus credenciales:

```env
VITE_FIREBASE_API_KEY=tu_api_key_real
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
VITE_STORE_WHATSAPP=51999999999
```

*(Reinicia `npm run dev` después de crear o editar `.env`.)*

---

## 2. Pegar las reglas de `firestore.rules` y crear el usuario administrador

### A. Reglas de seguridad
1. En Firebase Console, ve a **Cloud Firestore → Reglas**.
2. Reemplaza el contenido con el archivo [`firestore.rules`](./firestore.rules) de este repositorio.
   - `products`: lectura pública; escritura solo para usuarios autenticados.
   - `orders`: creación pública con validación básica para clientes; lectura, actualización y eliminación solo para usuarios autenticados.
3. Haz clic en **Publicar**.

### B. Crear el usuario administrador
1. Ve a **Authentication → Usuarios → Agregar usuario**.
2. Ingresa tu correo y contraseña de administrador (mínimo 6 caracteres) y haz clic en **Agregar usuario**.
3. Ahora podrás iniciar sesión en `/admin/login` con esas credenciales y crear tus productos reales desde la pestaña **Productos**.

> **Nota de seguridad:** Como cualquier usuario autenticado en este proyecto tiene acceso al panel administrador, mantén deshabilitado el registro público de usuarios y crea únicamente las cuentas de admin desde Firebase Console.

---

## 3. Desplegar la tienda en Vercel gratis

1. Sube este proyecto a un repositorio en **GitHub** (el archivo `.gitignore` ya excluye `.env` y `node_modules`).
2. Ingresa a [Vercel](https://vercel.com/) e inicia sesión con tu cuenta de GitHub.
3. Haz clic en **Add New → Project** e importa tu repositorio.
4. Verifica que Vercel detecte:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. En la sección **Environment Variables**, agrega las mismas variables de tu `.env`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_STORE_WHATSAPP` (opcional)
6. Haz clic en **Deploy**.
7. *(Importante)* Cuando Vercel te asigne el dominio (ej. `tu-tienda.vercel.app`), agrégalo en Firebase Console → **Authentication → Configuración → Dominios autorizados** para que el inicio de sesión del Panel Admin funcione sin problemas.

El archivo `vercel.json` ya está incluido para manejar correctamente las rutas internas de React Router (`/product/:id`, `/checkout`, `/admin`).
