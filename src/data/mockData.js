export const CATEGORIES = [
  'Todos',
  'Tecnología',
  'Ropa',
  'Accesorios',
  'Hogar',
];

export const PRODUCT_CATEGORIES = CATEGORIES.filter((cat) => cat !== 'Todos');

export const ORDER_STATUSES = ['Pendiente', 'Pagado', 'Enviado'];

export const PAYMENT_METHODS = ['Yape', 'Plin', 'Tarjeta', 'Contraentrega'];

export const INITIAL_MOCK_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Audífonos Inalámbricos Studio Pro',
    description:
      'Cancelación activa de ruido híbrida, sonido de alta fidelidad y hasta 35 horas de batería con carga rápida USB-C. Almohadillas ergonómicas de espuma viscoelástica ideales para largas jornadas de trabajo o viaje.',
    price: 349.0,
    stock: 18,
    category: 'Tecnología',
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    isFeatured: true,
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'prod-2',
    name: 'Smartwatch Minimal Active',
    description:
      'Pantalla AMOLED de 1.43 pulgadas, monitoreo cardíaco 24/7, GPS integrado, resistencia al agua 5 ATM y más de 100 modos deportivos. Correa de silicona intercambiable de alta durabilidad.',
    price: 279.0,
    stock: 12,
    category: 'Tecnología',
    imageUrl:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    isFeatured: true,
    createdAt: '2026-12-02T11:30:00.000Z',
  },
  {
    id: 'prod-3',
    name: 'Teclado Mecánico Compacto 75%',
    description:
      'Switches táctiles silenciosos, retroiluminación LED blanca regulable, conectividad inalámbrica dual (Bluetooth 5.1 / 2.4 GHz) y chasis de aluminio anodizado.',
    price: 229.0,
    stock: 9,
    category: 'Tecnología',
    imageUrl:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
    isFeatured: false,
    createdAt: '2026-12-03T14:15:00.000Z',
  },
  {
    id: 'prod-4',
    name: 'Casaca Urbana Impermeable',
    description:
      'Diseño minimalista de corte regular confeccionado en tejido técnico repelente al agua y cortaviento. Incluye capucha ajustable, bolsillos sellados y forro interior respirable.',
    price: 189.0,
    stock: 15,
    category: 'Ropa',
    imageUrl:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    isFeatured: true,
    createdAt: '2026-12-04T09:20:00.000Z',
  },
  {
    id: 'prod-5',
    name: 'Polera Oversize Algodón Pima',
    description:
      'Elaborada 100% en algodón pima peruano de alto gramaje (240 g). Tacto ultra suave, cuello rib reforzado y caída estructurada perfecta para looks casuales modernos.',
    price: 89.0,
    stock: 25,
    category: 'Ropa',
    imageUrl:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    isFeatured: false,
    createdAt: '2026-12-05T16:40:00.000Z',
  },
  {
    id: 'prod-6',
    name: 'Zapatillas Urban Runner Knit',
    description:
      'Capellada en malla tejida transpirable, entresuela de EVA de doble densidad para máxima amortiguación y suela de caucho antideslizante de excelente tracción.',
    price: 249.0,
    stock: 0,
    category: 'Ropa',
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    isFeatured: false,
    createdAt: '2026-12-06T08:10:00.000Z',
  },
  {
    id: 'prod-7',
    name: 'Mochila Antirrobo Tech 20L',
    description:
      'Compartimento acolchado para laptop de hasta 16 pulgadas, puerto de carga USB externo, bolsillos ocultos para documentos y tela Oxford impermeable de fácil limpieza.',
    price: 159.0,
    stock: 14,
    category: 'Accesorios',
    imageUrl:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    isFeatured: true,
    createdAt: '2026-12-07T12:00:00.000Z',
  },
  {
    id: 'prod-8',
    name: 'Lentes de Sol Polarizados Classic',
    description:
      'Montura ligera de acetato premium con bisagras metálicas y lunas polarizadas con protección total UV400. Incluye estuche rígido y paño de microfibra.',
    price: 119.0,
    stock: 20,
    category: 'Accesorios',
    imageUrl:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
    isFeatured: false,
    createdAt: '2026-12-08T15:30:00.000Z',
  },
  {
    id: 'prod-9',
    name: 'Billetera Slim de Cuero Genuino',
    description:
      'Diseño ultradelgado con protección RFID contra escaneos no autorizados. Capacidad para hasta 8 tarjetas y billetes sin generar bulto en el bolsillo.',
    price: 95.0,
    stock: 30,
    category: 'Accesorios',
    imageUrl:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80',
    isFeatured: false,
    createdAt: '2026-12-09T10:45:00.000Z',
  },
  {
    id: 'prod-10',
    name: 'Lámpara de Escritorio LED Minimal',
    description:
      'Brazo articulado en aluminio mate, control táctil de brillo y 3 temperaturas de color (cálida, neutra y fría). Ideal para home office y lectura nocturna sin fatiga visual.',
    price: 129.0,
    stock: 11,
    category: 'Hogar',
    imageUrl:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    isFeatured: true,
    createdAt: '2026-12-10T13:15:00.000Z',
  },
  {
    id: 'prod-11',
    name: 'Taza Térmica Cerámica Mate',
    description:
      'Acero inoxidable de doble pared con recubrimiento interior cerámico que mantiene el sabor puro del café o té. Conserva el calor por 6 horas y el frío por 12 horas.',
    price: 69.0,
    stock: 22,
    category: 'Hogar',
    imageUrl:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
    isFeatured: false,
    createdAt: '2026-12-11T09:05:00.000Z',
  },
  {
    id: 'prod-12',
    name: 'Difusor Ultrasónico Aromaterapia',
    description:
      'Diseño minimalista con acabado efecto piedra, capacidad de 300 ml, temporizador programable y apagado automático de seguridad. Silencioso para dormitorio u oficina.',
    price: 109.0,
    stock: 7,
    category: 'Hogar',
    imageUrl:
      'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=900&q=80',
    isFeatured: false,
    createdAt: '2026-12-12T17:20:00.000Z',
  },
];

export const INITIAL_MOCK_ORDERS = [
  {
    id: 'ORD-1001',
    customerName: 'María Fernanda López',
    customerPhone: '987654321',
    customerAddress: 'Av. Larco 450, Dpto 302, Miraflores, Lima',
    paymentMethod: 'Yape',
    items: [
      {
        id: 'prod-1',
        name: 'Audífonos Inalámbricos Studio Pro',
        price: 349.0,
        quantity: 1,
        imageUrl:
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      },
      {
        id: 'prod-11',
        name: 'Taza Térmica Cerámica Mate',
        price: 69.0,
        quantity: 2,
        imageUrl:
          'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
      },
    ],
    total: 487.0,
    status: 'Pagado',
    createdAt: '2026-12-20T15:30:00.000Z',
  },
  {
    id: 'ORD-1002',
    customerName: 'Carlos Mendoza Ríos',
    customerPhone: '945123789',
    customerAddress: 'Jr. Los Pinos 182, San Isidro, Lima',
    paymentMethod: 'Plin',
    items: [
      {
        id: 'prod-7',
        name: 'Mochila Antirrobo Tech 20L',
        price: 159.0,
        quantity: 1,
        imageUrl:
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
      },
    ],
    total: 159.0,
    status: 'Pendiente',
    createdAt: '2026-12-21T18:10:00.000Z',
  },
];
