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

  horarios: { checkIn: "13:00", checkOut: "12:00", checkInTexto: "1:00 p. m.", checkOutTexto: "12:00 del mediodía" },
  minNoches: 1,
  // Noches que cuentan como fin de semana (0 = domingo, 5 = viernes, 6 = sábado).
  // Cada cabaña puede tener "precioFinDeSemana"; si no lo tiene, cobra "precio" todos los días.
  diasFinDeSemana: [5, 6, 0],

  /* -------------------------- CABAÑAS -------------------------- */
  cabanas: [
    {
      id: "roble",
      nombre: "Cabañas del Puente",
      tipo: "Rústica de madera",
      etiqueta: "Rústica de madera · hasta 8 personas",
      capacidad: 8,
      recamaras: 2,
      camas: "3 camas + sofá", // PENDIENTE — tamaños de cama
      banos: 1.5,
      m2: 0, // PENDIENTE
      precio: 1800,            // lunes a jueves, por noche (MXN)
      precioFinDeSemana: 2100, // viernes, sábado y domingo, por noche (MXN)
      descripcion:
        "Toda de madera por dentro: techos con vigas, tapanco, chimenea de piedra y candil para las noches frías. Por fuera, patio de piedra con mesa de jardín y un porche entre flores y pinos.",
      destacados: ["Chimenea de piedra", "Tapanco", "Patio y porche", "Cocina equipada"],
      // Fotos reales.
      fotos: [
        IMG("rustica-fachada"),
        IMG("rustica-sala"),
        IMG("rustica-recamara-1"),
        IMG("rustica-recamara-2"),
        IMG("rustica-cocina"),
        IMG("rustica-tapanco"),
        IMG("rustica-bano"),
        IMG("rustica-medio-bano"),
        IMG("rustica-patio"),
        IMG("rustica-porche"),
      ],
    },
    {
      id: "puente",
      nombre: "Cabañas del Puente",
      tipo: "Casa grande",
      etiqueta: "Casa grande · hasta 8 personas",
      capacidad: 8,
      recamaras: 3,
      camas: "3 camas matrimoniales", // PENDIENTE — tamaños de cama
      banos: 2,
      m2: 0, // PENDIENTE
      precio: 4000,            // lunes a jueves, por noche (MXN)
      precioFinDeSemana: 5200, // viernes, sábado y domingo, por noche (MXN)
      descripcion:
        "Casa amplia bajo los pinos: sala de doble altura con chimenea, comedor de madera para todo el grupo, cocina integral con barra, tres recámaras y baño con tina. La escalera de madera y cristal sube bajo un tragaluz lleno de verde.",
      destacados: ["Sala con chimenea", "Baño con tina", "Comedor para grupo", "Estacionamiento"],
      // Fotos reales.
      fotos: [
        IMG("puente-sala"),
        IMG("puente-fachada"),
        IMG("puente-comedor"),
        IMG("puente-cocina"),
        IMG("puente-recamara-1"),
        IMG("puente-recamara-2"),
        IMG("puente-recamara-3"),
        IMG("puente-tina"),
        IMG("puente-bano-1"),
        IMG("puente-bano-2"),
        IMG("puente-escalera"),
        IMG("puente-tragaluz"),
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
    { titulo: "Fogata bajo las estrellas", texto: "Malvaviscos, historias y un cielo sin contaminación lumínica." },
    { titulo: "Senderos entre pinos", texto: "Caminatas tranquilas bajo los árboles, ideales al amanecer." },
    { titulo: "Noche de observación", texto: "Lejos de la ciudad, la Vía Láctea se ve a simple vista." },
    { titulo: "Junto al río", texto: "El agua corriendo entre los pinos: el sonido perfecto para leer o no hacer nada." },
  ],

  /* -------------------------- GALERÍA -------------------------- */
  galeria: [
    IMG("rustica-sala"),
    IMG("rustica-fachada"),
    IMG("puente-sala"),
    IMG("rustica-recamara-2"),
    IMG("puente-tina"),
    IMG("puente-comedor"),
    IMG("rustica-tapanco"),
    IMG("puente-recamara-3"),
    IMG("rustica-cocina"),
    IMG("puente-escalera"),
    IMG("rustica-patio"),
    IMG("puente-fachada"),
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
    ["¿A qué hora es la entrada y la salida?", "La entrada es a partir de la 1:00 p. m. y la salida a las 12:00 del mediodía. Si necesitas otro horario, pregúntanos."],
    ["¿Qué debo llevar?", "Ropa abrigadora, calzado cómodo para caminar, lámpara y tus alimentos. Nosotros ponemos blancos, toallas, leña y utensilios de cocina."],
  ],
};
