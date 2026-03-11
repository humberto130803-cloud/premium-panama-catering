export const siteConfig = {
  name: 'Premium Panama Catering',
  tagline: 'Excelencia Gastronómica para sus Eventos',
  description:
    'Servicio de catering de lujo para eventos corporativos, celebraciones sociales y reuniones especiales en Panamá.',
  phone: '270-3777',
  whatsapp: '+50727037777',
  whatsappLink: 'https://wa.me/50727037771',
  address: 'Av. 3 B Sur, Panamá, Provincia de Panamá',
  addressShort: 'Av. 3 B Sur, Panamá',
  rating: 4.8,
  reviewCount: 2,

  hours: [
    { day: 'Lunes – Martes', time: 'Por confirmar' },
    { day: 'Miércoles', time: '8:00 a.m. – 5:00 p.m.' },
    { day: 'Jueves – Sábado', time: 'Por confirmar' },
    { day: 'Domingo', time: 'Por confirmar' },
  ],

  services: [
    {
      icon: 'GiChefToque',
      title: 'Catering para Eventos',
      description:
        'Servicio completo de catering para toda clase de eventos. Menús personalizados adaptados a su visión y presupuesto.',
    },
    {
      icon: 'MdCorporateFare',
      title: 'Eventos Corporativos',
      description:
        'Almuerzos ejecutivos, cócteles empresariales y conferencias. Impresione a sus socios y clientes con nuestra gastronomía de primer nivel.',
    },
    {
      icon: 'GiPartyPopper',
      title: 'Celebraciones Sociales',
      description:
        'Bodas, quinceañeras, graduaciones y reuniones familiares. Hacemos de cada momento una experiencia gastronómica inolvidable.',
    },
    {
      icon: 'MdTableRestaurant',
      title: 'Alquiler de Mobiliario',
      description:
        'Mesas, sillas y decoración disponibles junto con nuestro servicio de catering. Todo lo que necesita en un solo lugar.',
    },
    {
      icon: 'GiMeal',
      title: 'Cotizaciones Personalizadas',
      description:
        'Respondemos con rapidez y profesionalismo. Cuéntenos sobre su evento y recibirá una propuesta detallada sin demora.',
    },
    {
      icon: 'MdLocalOffer',
      title: 'Paquetes Especiales',
      description:
        'Ofertas y paquetes diseñados para distintos tamaños de eventos. Calidad premium a precios accesibles.',
    },
  ],

  packages: [
    {
      name: 'Paquete Ejecutivo',
      ideal: 'Ideal para reuniones corporativas',
      features: [
        'Menú de 3 tiempos',
        'Servicio de meseros',
        'Montaje y desmontaje',
        'Vajilla y cubertería incluida',
        'Hasta 50 personas',
      ],
      cta: 'Solicitar cotización',
    },
    {
      name: 'Paquete Premium',
      ideal: 'Ideal para bodas y quinceañeras',
      featured: true,
      features: [
        'Menú de 5 tiempos',
        'Cóctel de bienvenida',
        'Servicio de sommelier',
        'Decoración de mesas',
        'Alquiler de mobiliario incluido',
        'Hasta 200 personas',
      ],
      cta: 'Solicitar cotización',
    },
    {
      name: 'Paquete Social',
      ideal: 'Ideal para graduaciones y reuniones',
      features: [
        'Buffet variado',
        'Estación de bebidas',
        'Personal de servicio',
        'Montaje básico',
        'Hasta 100 personas',
      ],
      cta: 'Solicitar cotización',
    },
  ],

  reviews: [
    {
      name: 'Simone Mitil',
      rating: 5,
      text: 'Muy responsables y la comida muy rica. Enviaron rápido su cotización.',
    },
    {
      name: 'Frank Daniel',
      rating: 5,
      text: 'Excelentes ofertas y local muy limpio.',
    },
  ],

  faq: [
    {
      q: '¿Con cuánto tiempo de anticipación debo hacer la reserva?',
      a: 'Recomendamos contactarnos con al menos 2 semanas de anticipación para eventos pequeños, y 4-6 semanas para eventos grandes como bodas o eventos corporativos.',
    },
    {
      q: '¿Ofrecen servicio fuera de Ciudad de Panamá?',
      a: 'Sí, podemos atender eventos en distintas provincias de Panamá. Contáctenos para coordinar la logística según la ubicación de su evento.',
    },
    {
      q: '¿Puedo personalizar el menú para mi evento?',
      a: 'Por supuesto. Cada menú se diseña según sus preferencias y necesidades. También adaptamos opciones para dietas especiales o restricciones alimentarias.',
    },
    {
      q: '¿Incluyen el alquiler de mobiliario con el catering?',
      a: 'El alquiler de mobiliario está disponible como parte de nuestros paquetes de catering. No alquilamos mobiliario de forma independiente.',
    },
    {
      q: '¿Cómo solicito una cotización?',
      a: 'Puede contactarnos por WhatsApp o llamarnos directamente. Le responderemos con una cotización personalizada a la brevedad posible.',
    },
  ],

  images: {
    hero: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80',
    about: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80',
    servicesBg: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1920&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80',
      'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
      'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=80',
      'https://images.unsplash.com/photo-1493770348161-369560ae357d?w=800&q=80',
      'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&q=80',
    ],
    ctaBg: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1920&q=80',
  },
}
