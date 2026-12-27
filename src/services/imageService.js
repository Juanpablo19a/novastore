import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { isStorageConfigured, storage } from '../lib/firebase';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_EMBEDDED_DATA_URL_LENGTH = 450000; // < 500k chars (Firestore rule & doc limit safe)
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export function validateImageFile(file) {
  if (!file) {
    throw new Error('No se seleccionó ningún archivo.');
  }

  const isImage =
    ALLOWED_IMAGE_TYPES.includes(file.type) || file.type.startsWith('image/');
  if (!isImage) {
    throw new Error(
      'Formato no compatible. Elige una imagen (JPG, PNG, WEBP o GIF).'
    );
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('La imagen supera el tamaño máximo permitido (10 MB).');
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo seleccionado.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error('No se pudo procesar la imagen seleccionada.'));
    img.src = src;
  });
}

function renderToDataUrl(img, maxDim, mimeType, quality) {
  const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * ratio));
  const height = Math.max(1, Math.round(img.height * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('El navegador no permite procesar imágenes en este momento.');
  }

  if (mimeType === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
  }

  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL(mimeType, quality);
}

export async function compressImageToDataUrl(file) {
  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(rawDataUrl);

  const attempts = [
    { maxDim: 900, mimeType: 'image/webp', quality: 0.78 },
    { maxDim: 800, mimeType: 'image/jpeg', quality: 0.76 },
    { maxDim: 640, mimeType: 'image/jpeg', quality: 0.68 },
    { maxDim: 480, mimeType: 'image/jpeg', quality: 0.6 },
  ];

  for (const { maxDim, mimeType, quality } of attempts) {
    const dataUrl = renderToDataUrl(img, maxDim, mimeType, quality);
    if (
      dataUrl.startsWith('data:image/') &&
      dataUrl.length <= MAX_EMBEDDED_DATA_URL_LENGTH
    ) {
      return dataUrl;
    }
  }

  throw new Error(
    'La imagen es demasiado grande incluso comprimida. Prueba con otra foto más liviana.'
  );
}

function uploadToFirebaseStorage(file, onProgress) {
  return new Promise((resolve, reject) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storageRef = ref(storage, `products/${Date.now()}-${safeName}`);
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type || 'image/jpeg',
    });

    const timeoutId = setTimeout(() => {
      uploadTask.cancel();
      reject(new Error('Tiempo de espera agotado al subir a Firebase Storage.'));
    }, 15000);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        if (onProgress && snapshot.totalBytes > 0) {
          const progress = Math.round(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          onProgress(progress);
        }
      },
      (error) => {
        clearTimeout(timeoutId);
        reject(error);
      },
      async () => {
        clearTimeout(timeoutId);
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

/**
 * Procesa y sube una imagen seleccionada desde la PC o celular.
 * - Si Firebase Storage está disponible, intenta subirla y devuelve la URL pública.
 * - Si Storage no está configurado o no responde (p. ej. modo demo o plan sin Storage),
 *   la comprime de forma segura a Data URL para poder guardarla igualmente.
 */
export async function uploadProductImage(file, onProgress) {
  validateImageFile(file);

  if (isStorageConfigured && storage) {
    try {
      const url = await uploadToFirebaseStorage(file, onProgress);
      return { url, source: 'storage' };
    } catch (error) {
      console.warn(
        'No se pudo subir a Firebase Storage; se usará la imagen optimizada localmente.',
        error
      );
    }
  }

  onProgress?.(40);
  const dataUrl = await compressImageToDataUrl(file);
  onProgress?.(100);
  return { url: dataUrl, source: 'embedded' };
}
