/* =====================================================================
   CABAÑAS EL PUENTE — CONFIGURACIÓN DEL SITIO
   ---------------------------------------------------------------------
   Todo el contenido editable vive aquí. Cambia estos valores y el sitio
   se actualiza solo (no hace falta tocar HTML ni CSS).

   ⚠️  Los campos marcados con  // PENDIENTE  son datos de ejemplo que
       debe confirmar la dueña del negocio antes de difundir el sitio.
   ===================================================================== */

// Fotos guardadas en assets/img/. Para usar fotos propias, ponlas ahí y cambia el id.
const IMG = (id) => `assets/img/${id}.jpg`;

window.SITE = {
  nombre: "Cabañas El Puente",
  eslogan: "Cabañas rústicas y acogedoras entre pinos",

  // Número en formato internacional, solo dígitos (ej. México: 52 + 10 dígitos).
  whatsapp: "", // PENDIENTE — ej. "5215512345678"
  correo: "",   // PENDIENTE — opcional
  instagram: "", // PENDIENTE — opcional, ej. "cabanaselpuente"

  moneda: "MXN", // PENDIENTE — MXN, ARS, COP, CLP, USD…
  locale: "es-MX",

  ubicacion: {
    pueblo: "Mazamitla",
    estado: "Jalisco",
    pais: "MX",
    direccion: "Mazamitla, Jalisco, México", // PENDIENTE — agregar calle y número exactos
    referencia: "En la Sierra del Tigre, a unas 2 horas en auto de Guadalajara (≈130 km).", // PENDIENTE — referencia exacta
    // Búsqueda o coordenadas para el mapa. Cambia por las coordenadas exactas, ej. "19.9150,-103.0190"
    mapa: "Mazamitla, Jalisco, México",
  },

  /* -------------------------- EL PUEBLO -------------------------- */
  pueblo: {
    titulo: "Mazamitla, Pueblo Mágico",
    intro:
      "Mazamitla es un Pueblo Mágico (desde 2005) conocido por sus bosques y su clima fresco. Le dicen «la Suiza de México»: está en la Sierra del Tigre, al sur de Jalisco, rodeado de pinos, con aire limpio, neblina por las mañanas, calles empedradas y casitas de fachada blanca con techos de teja y balcones de madera.",
    datos: [
      ["Pueblo Mágico", "desde 2005"],
      ["≈ 2 h", "desde Guadalajara"],
      ["Clima fresco", "todo el año"],
      ["Bosque de pino", "Sierra del Tigre"],
    ],
    lugares: [
      { icono: "water", titulo: "Cascada El Salto", texto: "Una caminata entre pinos en la zona de Los Cazos te lleva hasta esta cascada." },
      { icono: "route", titulo: "Parques de aventura", texto: "Tirolesas, cuatrimotos y puentes colgantes para los más aventureros." },
      { icono: "tree", titulo: "Cabalgatas y senderos", texto: "Recorre la Sierra del Tigre a caballo o a pie." },
      { icono: "pin", titulo: "Centro del pueblo", texto: "Plaza principal, calles empedradas, artesanías y dulces típicos." },
    ],
  },

  horarios: { checkIn: "15:00", checkOut: "12:00" }, // PENDIENTE
  minNoches: 1,
  recargoFinDeSemana: 0.15, // +15 % viernes y sábado. Pon 0 para desactivar.

  /* -------------------------- CABAÑAS -------------------------- */
  // PENDIENTE — nombres, capacidad y precios de ejemplo.
  cabanas: [
    {
      id: "roble",
      nombre: "Cabaña El Roble",
      etiqueta: "Ideal para parejas",
      capacidad: 2,
      recamaras: 1,
      camas: "1 cama King",
      banos: 1,
      m2: 38,
      precio: 1450,
      descripcion:
        "Cabaña de troncos rodeada de pinos, con chimenea frente a la cama y terraza privada para el café de la mañana. Pensada para desconectarse en pareja.",
      destacados: ["Chimenea", "Terraza privada", "Vista al bosque", "Cafetera"],
      fotos: [
        IMG("1449158743715-0a90ebb6d2d8"),
        IMG("1505693416388-ac5ce068fe85"),
        IMG("1499696010180-025ef6e1a8f9"),
      ],
    },
    {
      id: "pino",
      nombre: "Cabaña El Pino",
      etiqueta: "Más reservada",
      capacidad: 4,
      recamaras: 2,
      camas: "1 Queen + 2 individuales",
      banos: 1,
      m2: 55,
      precio: 2200,
      descripcion:
        "Estilo A-frame con ventanales de piso a techo, cocina equipada y asador propio. Perfecta para familias pequeñas o dos parejas.",
      destacados: ["Asador propio", "Cocina equipada", "Ventanales", "Wi-Fi"],
      fotos: [
        IMG("1595521624992-48a59aef95e3"),
        IMG("1583847268964-b28dc8f51f92"),
        IMG("1522771739844-6a9f6d5f14af"),
      ],
    },
    {
      id: "rio",
      nombre: "Cabaña El Río",
      etiqueta: "Junto al agua",
      capacidad: 4,
      recamaras: 1,
      camas: "1 Queen + sofá cama",
      banos: 1,
      m2: 48,
      precio: 1950,
      descripcion:
        "A unos pasos del río. Duerme con el sonido del agua, descansa en la hamaca y cena bajo las estrellas en el fogatero.",
      destacados: ["Hamaca", "Fogatero", "Cerca del río", "Chimenea"],
      fotos: [
        IMG("1587061949409-02df41d5e562"),
        IMG("1513694203232-719a280e022f"),
        IMG("1441974231531-c6227db76b6e"),
      ],
    },
    {
      id: "mirador",
      nombre: "Cabaña El Mirador",
      etiqueta: "Para grupos",
      capacidad: 6,
      recamaras: 3,
      camas: "2 Queen + 2 individuales",
      banos: 2,
      m2: 85,
      precio: 3200,
      descripcion:
        "La más amplia del complejo. Gran comedor de madera para compartir en grupo, cocina integral con barra y una escalera de madera y cristal bajo un tragaluz que deja entrar el verde de los árboles.",
      destacados: ["Comedor de madera", "Cocina con barra", "Tragaluz entre árboles", "2 baños"],
      // Fotos reales (PENDIENTE: confirmar que son de esta cabaña).
      fotos: [
        IMG("puente-comedor"),
        IMG("puente-cocina"),
        IMG("puente-escalera"),
        IMG("puente-tragaluz"),
        IMG("1542718610-a1d656d1884c"),
      ],
    },
  ],

  /* -------------------------- SERVICIOS -------------------------- */
  // PENDIENTE — marca solo los que realmente se ofrecen.
  servicios: [
    { icono: "fire", titulo: "Chimenea", texto: "Leña incluida para las noches frías." },
    { icono: "grill", titulo: "Asador", texto: "Asadores y utensilios para tu carne asada." },
    { icono: "wifi", titulo: "Wi-Fi", texto: "Conexión para lo indispensable." },
    { icono: "car", titulo: "Estacionamiento", texto: "Gratuito y dentro de la propiedad." },
    { icono: "kitchen", titulo: "Cocina equipada", texto: "Estufa, refrigerador, vajilla y cafetera." },
    { icono: "bed", titulo: "Blancos y toallas", texto: "Camas listas a tu llegada." },
    { icono: "water", titulo: "Agua caliente", texto: "Regadera con agua caliente todo el día." },
    { icono: "tree", titulo: "Áreas verdes", texto: "Jardín, hamacas y fogatero común." },
  ],

  /* -------------------------- EXPERIENCIAS -------------------------- */
  experiencias: [
    { titulo: "Fogata bajo las estrellas", texto: "Malvaviscos, historias y un cielo sin contaminación lumínica.", foto: IMG("1478131143081-80f7f84ca84d", 900) },
    { titulo: "Senderos entre pinos", texto: "Caminatas tranquilas bajo los árboles, ideales al amanecer.", foto: IMG("1440581572325-0bea30075d9d", 900) },
    { titulo: "Noche de observación", texto: "Lejos de la ciudad, la Vía Láctea se ve a simple vista.", foto: IMG("1517824806704-9040b037703b", 900) },
    { titulo: "Junto al río", texto: "El agua corriendo entre los pinos: el sonido perfecto para leer o no hacer nada.", foto: IMG("1473448912268-2022ce9509d8", 900) },
  ],

  /* -------------------------- GALERÍA -------------------------- */
  galeria: [
    IMG("puente-comedor"),
    IMG("puente-escalera"),
    IMG("puente-cocina"),
    IMG("puente-tragaluz"),
    IMG("1447752875215-b2761acb3c5d"),
    IMG("1418065460487-3e41a6c84dc5"),
    IMG("1478131143081-80f7f84ca84d"),
    IMG("1587061949409-02df41d5e562"),
  ],

  /* -------------------------- POLÍTICAS -------------------------- */
  // PENDIENTE — ajustar a las reglas reales del lugar.
  politicas: [
    ["Anticipo", "Se aparta con el 50 % del total. El resto se paga al llegar."],
    ["Cancelación", "Cancelación sin costo hasta 7 días antes de la llegada."],
    ["Mascotas", "Pregunta por disponibilidad de cabañas pet friendly."],
    ["Silencio", "De 23:00 a 8:00 para el descanso de todos."],
  ],

  /* -------------------------- PREGUNTAS FRECUENTES -------------------------- */
  faq: [
    ["¿Cómo reservo?", "Elige tu cabaña y fechas, toca «Reservar por WhatsApp» y te llega un mensaje listo con tu solicitud. Te confirmamos disponibilidad y la forma de pago."],
    ["¿Los precios son por persona?", "No. El precio es por cabaña por noche, hasta la capacidad indicada."],
    ["¿Cómo llego desde Guadalajara?", "Mazamitla está a unas 2 horas en auto de Guadalajara (≈130 km). Al reservar te enviamos la ubicación exacta de las cabañas por WhatsApp."],
    ["¿Qué clima hace en Mazamitla?", "Es clima de montaña: días templados y noches frescas todo el año, y frías en invierno. Trae ropa abrigadora; la chimenea hace el resto."],
    ["¿Hay señal de celular?", "Hay Wi-Fi en las cabañas. La señal de celular puede variar según tu compañía."],
    ["¿Puedo llevar a mi mascota?", "Escríbenos antes de reservar para confirmar si hay una cabaña disponible para mascotas."],
    ["¿A qué hora es la entrada y la salida?", "Entrada a partir de las 15:00 y salida antes de las 12:00. Si necesitas otro horario, pregúntanos."],
    ["¿Qué debo llevar?", "Ropa abrigadora, calzado cómodo para caminar, lámpara y tus alimentos. Nosotros ponemos blancos, toallas, leña y utensilios de cocina."],
  ],
};
