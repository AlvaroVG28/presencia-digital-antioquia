/**
 * CONFIGURACIÓN MAESTRA DEL NEGOCIO (ÚNICO ARCHIVO A EDITAR POR CLIENTE)
 * ---------------------------------------------------------------------
 * Para crear la web de un cliente nuevo:
 * 1. Duplica la carpeta `template-cliente`.
 * 2. Edita SOLO este archivo (`config.js`).
 * 3. Sube la carpeta a tu hosting estático (GitHub Pages / Cloudflare Pages / Netlify).
 */
window.BUSINESS_CONFIG = {
  // Identidad básica
  name: "Cabañas Bosque Vivo",
  shortBadge: "Demo editable · El Retiro, Antioquia",
  availabilityBadge: "Disponible este fin de semana · El Retiro, Antioquia",
  tagline: "Descanso entre pinos y aire puro a 35 minutos de Medellín.",
  category: "LodgingBusiness", // Ej: LodgingBusiness, Restaurant, LocalBusiness, AutoRepair, Store
  categoryLabel: "Cabañas & Glamping",
  municipality: "El Retiro, Antioquia",
  address: "Vereda El Tabacal, Km 4 vía a La Ceja, El Retiro, Antioquia",
  schedule: "Check-in 3:00 p. m. · Check-out 12:00 m. · Atención 7:00 a. m. – 9:00 p. m.",

  // Contacto (solo dígitos con indicativo 57 para WhatsApp)
  whatsapp: "573023524546",
  phoneDisplay: "302 352 4546",
  instagram: "@cabanasbosquevivo",
  instagramUrl: "https://www.instagram.com/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=El+Retiro+Antioquia",
  priceRange: "$$",

  // Colores de marca (se aplican automáticamente a toda la página)
  theme: {
    primary: "#1e4d3b",      // Verde bosque profundo
    primaryDark: "#143528",  // Verde oscuro para hover
    accent: "#c87d4b",       // Terracota cálido
    surface: "#faf7f2",      // Fondo crema suave
    card: "#ffffff",         // Fondo tarjetas
    text: "#18201c"          // Texto principal
  },

  // Portada cinematográfica (Hero full-bleed)
  hero: {
    title: "Desconéctate del ruido en cabañas con jacuzzi privado",
    subtitle:
      "Reserva directo por WhatsApp sin comisiones de plataformas. Desayuno campesino incluido, fogata bajo las estrellas y vista al bosque.",
    ctaPrimary: "Reservar por WhatsApp",
    ctaSecondary: "Explorar cabañas y planes",
    imageUrl:
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Cabaña de madera rodeada de bosque en Antioquia"
  },

  // Barra rápida glassmorphism en la base del hero
  quickInfo: [
    { label: "Ubicación", value: "El Retiro · 35 min de Medellín" },
    { label: "Horario", value: "Atención 7:00 a. m. – 9:00 p. m." },
    { label: "Planes desde", value: "$95.000 COP" },
    { label: "WhatsApp", value: "Respuesta en < 10 min" }
  ],

  // Franja de prueba social (Stats)
  stats: [
    { value: "4.9 ★", label: "Calificación en Google" },
    { value: "+180", label: "Reservas directas este año" },
    { value: "< 10 min", label: "Tiempo de respuesta WhatsApp" },
    { value: "0%", label: "Comisiones de intermediarios" }
  ],

  // Beneficios rápidos (4 puntos de confianza)
  highlights: [
    { icon: "⚡", title: "Respuesta inmediata", text: "Cotizas fechas y separas en minutos directo por WhatsApp." },
    { icon: "🍳", title: "Desayuno incluido", text: "Arepas, café de origen y frutas frescas cada mañana." },
    { icon: "🚗", title: "Parqueadero privado", text: "Acceso seguro dentro de la propiedad para tu vehículo." },
    { icon: "🌲", title: "Privacidad total", text: "Cabañas independientes rodeadas de pinos y bosque nativo." }
  ],

  // Catálogo / Servicios (se filtran automáticamente por `category`)
  catalogTitle: "Cabañas y experiencias",
  catalogSubtitle:
    "Arma tu cotización agregando cabaña y adicionales, o consulta un plan específico con un clic en WhatsApp.",
  items: [
    {
      id: "item-mirador",
      name: "Cabaña Mirador (Pareja)",
      category: "Cabañas",
      price: 380000,
      unit: "por noche",
      badge: "Más pedida",
      description:
        "Cama queen, jacuzzi climatizado privado, chimenea, malla catamarán, Wi-Fi y desayuno artesanal para 2 personas.",
      imageUrl:
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "item-roble",
      name: "Cabaña Familiar Roble (4–6 personas)",
      category: "Cabañas",
      price: 620000,
      unit: "por noche",
      badge: "Ideal familias",
      description:
        "2 habitaciones, cocina equipada, terraza con asador, zona verde privada y parqueadero para 2 carros.",
      imageUrl:
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "item-domo",
      name: "Domo Estrellas (Glamping)",
      category: "Glamping",
      price: 340000,
      unit: "por noche",
      badge: "Nuevo",
      description:
        "Vista panorámica al bosque, baño privado con agua caliente, fogata exterior y kit de malvaviscos.",
      imageUrl:
        "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "item-romantica",
      name: "Decoración Romántica",
      category: "Adicionales",
      price: 120000,
      unit: "paquete",
      badge: "Extra",
      description:
        "Pétalos, globos biodegradables, tabla de quesos, botella de vino y mensaje personalizado.",
      imageUrl:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "item-pasadia",
      name: "Pasadía Relax",
      category: "Experiencias",
      price: 150000,
      unit: "por pareja",
      badge: "Entre semana",
      description:
        "Acceso de 9:00 a. m. a 5:00 p. m., almuerzo típico, jacuzzi privado 2 horas y bebida caliente.",
      imageUrl:
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "item-fogata",
      name: "Fogata & Cena Campestre",
      category: "Adicionales",
      price: 95000,
      unit: "por pareja",
      badge: "Recomendado",
      description:
        "Asado o trucha al ajillo, acompañamiento artesanal, chocolate caliente y leña lista para la noche.",
      imageUrl:
        "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80"
    }
  ],

  // Galería editorial (Bento grid + Lightbox interactivo)
  galleryTitle: "Así se siente despertar aquí",
  gallerySubtitle: "Toca cualquier foto para verla en pantalla completa.",
  gallery: [
    {
      imageUrl:
        "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=85",
      caption: "Vista al amanecer entre la montaña y el bosque de pinos"
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      caption: "Interiores cálidos en madera y lencería de hotel"
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
      caption: "Zonas de descanso ideales para desconectarse"
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
      caption: "Senderos ecológicos privados a pasos de tu cabaña"
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
      caption: "Café de origen recién pasado en tu terraza"
    }
  ],

  // Testimonios de clientes
  testimonials: [
    {
      author: "Camila Restrepo",
      origin: "Medellín",
      text: "La cabaña estaba impecable, la vista es increíble y nos respondieron súper rápido por WhatsApp."
    },
    {
      author: "Andrés Gómez",
      origin: "Envigado",
      text: "Excelente sitio para celebrar aniversario. El jacuzzi calientico y el desayuno campesino de diez."
    },
    {
      author: "Juliana Vélez",
      origin: "Rionegro",
      text: "Fácil de llegar y muy tranquilo. Reservamos directo sin pagar comisiones extra."
    }
  ],

  // Preguntas frecuentes
  faqs: [
    {
      q: "¿Cómo confirmo mi reserva?",
      a: "Arma tu cotización aquí mismo o escríbenos por WhatsApp con la fecha deseada y número de personas. Confirmamos disponibilidad y separas con el 50% por Nequi o transferencia Bancolombia."
    },
    {
      q: "¿Aceptan mascotas?",
      a: "Sí, somos pet friendly en las cabañas seleccionadas (avísanos al momento de reservar para prepararte el espacio)."
    },
    {
      q: "¿Tienen buen acceso para automóvil?",
      a: "Sí, la vía principal está pavimentada y los últimos 300 metros son en placa huella en buen estado."
    }
  ],

  // Mensaje inicial general para el botón principal de WhatsApp
  defaultWhatsappMessage:
    "Hola, vi su página web y me gustaría consultar disponibilidad y precios."
};
