/**
 * Panel del docente — Editar figuritas aquí.
 * El juego lee automáticamente este archivo.
 * Para agregar una figurita nueva, copiá el formato de abajo.
 */
const figuritas = [
  // ── HARDWARE ──
  {
    id: 1,
    nombre: "CPU",
    categoria: "Hardware",
    pregunta: "¿Cómo se llama el cerebro de la computadora?",
    respuesta: "cpu",
    descripcion: "Es el procesador, el cerebro que hace funcionar todo.",
    dato: "CPU significa Unidad Central de Procesamiento.",
    rareza: "Comun",
    imagen: "img/CPU.jpg",
    emoji: "🧠"
  },
  {
    id: 2,
    nombre: "Monitor",
    categoria: "Hardware",
    pregunta: "¿Qué dispositivo sirve para ver las imágenes en la pantalla?",
    respuesta: "monitor",
    descripcion: "Permite ver todo lo que ocurre en la computadora.",
    dato: "También sirve para mirar videos y jugar.",
    rareza: "Comun",
    imagen: "img/monitor.jpg",
    emoji: "🖥️"
  },
  {
    id: 3,
    nombre: "PC Completa",
    categoria: "Hardware",
    pregunta: "¿Cómo se llama la computadora de escritorio con todos sus componentes?",
    respuesta: "pc",
    descripcion: "Es una computadora de escritorio con monitor, CPU, teclado y mouse.",
    dato: "PC significa Computadora Personal.",
    rareza: "Rara",
    imagen: "img/pc_completa.jpg",
    emoji: "💻"
  },
  {
    id: 4,
    nombre: "Memoria RAM",
    categoria: "Hardware",
    pregunta: "¿Qué parte guarda información mientras la computadora está encendida?",
    respuesta: "ram",
    descripcion: "La RAM guarda datos temporales para que todo funcione rápido.",
    dato: "Si apagás la PC, la RAM se borra.",
    rareza: "Comun",
    imagen: null,
    emoji: "📟"
  },
  {
    id: 5,
    nombre: "Tarjeta Madre",
    categoria: "Hardware",
    pregunta: "¿Cómo se llama la placa donde se conectan todas las partes?",
    respuesta: "tarjeta madre",
    descripcion: "Es la placa principal que une CPU, RAM y demás componentes.",
    dato: "También se le dice motherboard.",
    rareza: "Rara",
    imagen: null,
    emoji: "🔌"
  },

  // ── PERIFÉRICOS ──
  {
    id: 6,
    nombre: "Teclado",
    categoria: "Perifericos",
    pregunta: "¿Con qué escribimos letras y números en la computadora?",
    respuesta: "teclado",
    descripcion: "Tiene muchas teclas para escribir y dar órdenes.",
    dato: "El teclado QWERTY es el más usado en el mundo.",
    rareza: "Comun",
    imagen: "img/teclado.png",
    emoji: "⌨️"
  },
  {
    id: 7,
    nombre: "Mouse",
    categoria: "Perifericos",
    pregunta: "¿Cómo se llama el ratón que movemos con la mano?",
    respuesta: "mouse",
    descripcion: "Sirve para mover el cursor y hacer clic en la pantalla.",
    dato: "También se le dice ratón en español.",
    rareza: "Comun",
    imagen: "img/mouse.jpg",
    emoji: "🖱️"
  },
  {
    id: 8,
    nombre: "Impresora",
    categoria: "Perifericos",
    pregunta: "¿Qué dispositivo pasa lo de la pantalla al papel?",
    respuesta: "impresora",
    descripcion: "Imprime documentos, fotos y dibujos en papel.",
    dato: "Puede imprimir en blanco y negro o a color.",
    rareza: "Comun",
    imagen: null,
    emoji: "🖨️"
  },
  {
    id: 9,
    nombre: "Auriculares",
    categoria: "Perifericos",
    pregunta: "¿Qué usamos para escuchar sonidos sin molestar a otros?",
    respuesta: "auriculares",
    descripcion: "Se ponen en las orejas para escuchar música o videos.",
    dato: "También se llaman cascos o headphones.",
    rareza: "Rara",
    imagen: null,
    emoji: "🎧"
  },
  {
    id: 10,
    nombre: "Webcam",
    categoria: "Perifericos",
    pregunta: "¿Qué cámara nos permite verse en videollamadas?",
    respuesta: "webcam",
    descripcion: "Es una cámara pequeña conectada a la computadora.",
    dato: "Muchas laptops ya traen webcam integrada.",
    rareza: "Rara",
    imagen: null,
    emoji: "📷"
  },

  // ── INTERNET ──
  {
    id: 11,
    nombre: "Wi-Fi",
    categoria: "Internet",
    pregunta: "¿Cómo se llama la conexión a internet sin cables?",
    respuesta: "wifi",
    descripcion: "Permite conectarse a internet de forma inalámbrica.",
    dato: "Wi-Fi funciona con ondas de radio invisibles.",
    rareza: "Comun",
    imagen: null,
    emoji: "📶"
  },
  {
    id: 12,
    nombre: "Navegador",
    categoria: "Internet",
    pregunta: "¿Qué programa usamos para visitar páginas web?",
    respuesta: "navegador",
    descripcion: "Abre sitios como Google, YouTube o juegos online.",
    dato: "Chrome, Firefox y Edge son navegadores populares.",
    rareza: "Comun",
    imagen: null,
    emoji: "🌐"
  },
  {
    id: 13,
    nombre: "Correo Electrónico",
    categoria: "Internet",
    pregunta: "¿Cómo se llama el mensaje que enviamos por internet?",
    respuesta: "correo",
    descripcion: "Permite enviar y recibir mensajes a cualquier persona.",
    dato: "Un correo tiene una dirección como nombre@gmail.com.",
    rareza: "Comun",
    imagen: null,
    emoji: "📧"
  },
  {
    id: 14,
    nombre: "Bandera Argentina",
    categoria: "Internet",
    pregunta: "¿De qué país es la bandera celeste y blanca con un sol?",
    respuesta: "argentina",
    descripcion: "En internet podemos buscar información sobre nuestro país.",
    dato: "La bandera argentina tiene el Sol de Mayo en el centro.",
    rareza: "Rara",
    imagen: "img/bandera_argentina.jpg",
    emoji: "🇦🇷"
  },
  {
    id: 15,
    nombre: "Buscador",
    categoria: "Internet",
    pregunta: "¿Qué herramienta usamos para buscar información en internet?",
    respuesta: "buscador",
    descripcion: "Escribís una pregunta y te muestra muchas respuestas.",
    dato: "Google es el buscador más conocido del mundo.",
    rareza: "Rara",
    imagen: null,
    emoji: "🔍"
  },

  // ── ALMACENAMIENTO ──
  {
    id: 16,
    nombre: "Disco Duro",
    categoria: "Almacenamiento",
    pregunta: "¿Dónde se guardan los archivos para siempre en la PC?",
    respuesta: "disco duro",
    descripcion: "Almacena fotos, juegos, documentos y programas.",
    dato: "Un disco duro puede guardar miles de fotos.",
    rareza: "Comun",
    imagen: null,
    emoji: "💾"
  },
  {
    id: 17,
    nombre: "Memoria USB",
    categoria: "Almacenamiento",
    pregunta: "¿Cómo se llama el pendrive que guarda archivos?",
    respuesta: "usb",
    descripcion: "Es un dispositivo pequeño que se conecta a la computadora.",
    dato: "También se le dice pendrive o memoria flash.",
    rareza: "Comun",
    imagen: null,
    emoji: "🔑"
  },
  {
    id: 18,
    nombre: "Tarjeta SD",
    categoria: "Almacenamiento",
    pregunta: "¿Qué tarjeta pequeña usan las cámaras y celulares?",
    respuesta: "tarjeta sd",
    descripcion: "Guarda fotos y videos en cámaras y tablets.",
    dato: "SD significa Secure Digital.",
    rareza: "Rara",
    imagen: null,
    emoji: "🃏"
  },
  {
    id: 19,
    nombre: "La Nube",
    categoria: "Almacenamiento",
    pregunta: "¿Cómo se llama guardar archivos en internet?",
    respuesta: "nube",
    descripcion: "Los archivos se guardan en servidores de internet, no en tu PC.",
    dato: "Google Drive y OneDrive son servicios de nube.",
    rareza: "Epica",
    imagen: null,
    emoji: "☁️"
  },
  {
    id: 20,
    nombre: "CD y DVD",
    categoria: "Almacenamiento",
    pregunta: "¿Qué disco redondo se usaba antes para guardar música?",
    respuesta: "cd",
    descripcion: "Discos ópticos que guardaban música, películas y datos.",
    dato: "Los CD fueron muy populares antes de la memoria USB.",
    rareza: "Rara",
    imagen: null,
    emoji: "💿"
  },

  // ── SOFTWARE ──
  {
    id: 21,
    nombre: "Sistema Operativo",
    categoria: "Software",
    pregunta: "¿Qué programa principal hace funcionar toda la computadora?",
    respuesta: "sistema operativo",
    descripcion: "Es el software base, como Windows, Mac o Linux.",
    dato: "Sin sistema operativo la PC no puede funcionar.",
    rareza: "Comun",
    imagen: null,
    emoji: "⚙️"
  },
  {
    id: 22,
    nombre: "Juego de PC",
    categoria: "Software",
    pregunta: "¿Qué tipo de programa usamos para divertirnos en la computadora?",
    respuesta: "juego",
    descripcion: "Programas diseñados para jugar y aprender divirtiéndose.",
    dato: "Hay juegos educativos que enseñan matemáticas y más.",
    rareza: "Comun",
    imagen: null,
    emoji: "🎮"
  },
  {
    id: 23,
    nombre: "Procesador de Texto",
    categoria: "Software",
    pregunta: "¿Qué programa usamos para escribir cartas y trabajos?",
    respuesta: "word",
    descripcion: "Permite escribir, editar y dar formato a textos.",
    dato: "Word es el procesador de textos más conocido.",
    rareza: "Comun",
    imagen: null,
    emoji: "📝"
  },
  {
    id: 24,
    nombre: "VAR",
    categoria: "Software",
    pregunta: "¿Qué tecnología usa computadoras para revisar jugadas en el fútbol?",
    respuesta: "var",
    descripcion: "El VAR usa cámaras y software para ayudar a los árbitros.",
    dato: "VAR significa Videoarbitraje o Asistente de Video.",
    rareza: "Epica",
    imagen: "img/Var.jpg",
    emoji: "📹"
  },
  {
    id: 25,
    nombre: "Antivirus",
    categoria: "Software",
    pregunta: "¿Qué programa protege la computadora de virus?",
    respuesta: "antivirus",
    descripcion: "Detecta y elimina programas dañinos.",
    dato: "Siempre hay que mantener el antivirus actualizado.",
    rareza: "Rara",
    imagen: null,
    emoji: "🛡️"
  },

  // ── DISPOSITIVOS ──
  {
    id: 26,
    nombre: "Laptop",
    categoria: "Dispositivos",
    pregunta: "¿Cómo se llama la computadora portátil que podemos llevar?",
    respuesta: "laptop",
    descripcion: "Es una computadora completa que se puede transportar.",
    dato: "También se le dice notebook o portátil.",
    rareza: "Comun",
    imagen: "img/laptop.jpg",
    emoji: "💻"
  },
  {
    id: 27,
    nombre: "Tablet",
    categoria: "Dispositivos",
    pregunta: "¿Qué dispositivo tiene pantalla táctil y es más grande que un celular?",
    respuesta: "tablet",
    descripcion: "Se usa con los dedos en la pantalla, sin teclado.",
    dato: "Las tablets son ideales para dibujar y leer.",
    rareza: "Rara",
    imagen: null,
    emoji: "📱"
  },
  {
    id: 28,
    nombre: "Pelota de Fútbol",
    categoria: "Dispositivos",
    pregunta: "¿Con qué objeto redondo jugamos al fútbol?",
    respuesta: "pelota",
    descripcion: "Hoy las pelotas profesionales usan sensores y tecnología.",
    dato: "La pelota del Mundial 2022 tenía un chip adentro.",
    rareza: "Rara",
    imagen: "img/pelota_de_furbol.jpg",
    emoji: "⚽"
  },
  {
    id: 29,
    nombre: "Selección Argentina",
    categoria: "Dispositivos",
    pregunta: "¿Qué equipo de fútbol ganó el Mundial 2022?",
    respuesta: "argentina",
    descripcion: "La Scaloneta usa tecnología para entrenar y analizar partidos.",
    dato: "Messi levantó la Copa del Mundo en Qatar 2022.",
    rareza: "Legendaria",
    imagen: "img/seleccion_argentina.jpg",
    emoji: "⭐"
  },
  {
    id: 30,
    nombre: "Messi",
    categoria: "Dispositivos",
    pregunta: "¿Cómo se llama el mejor jugador argentino de la historia?",
    respuesta: "messi",
    descripcion: "Lionel Messi es un crack que inspira a millones de niños.",
    dato: "Messi ganó 8 veces el Balón de Oro.",
    rareza: "Legendaria",
    imagen: "img/messi.jpg",
    emoji: "🐐"
  }
];

/** Categorías disponibles (se generan automáticamente desde figuritas) */
const categorias = [...new Set(figuritas.map(f => f.categoria))];

/** Nombres bonitos para mostrar en pantalla */
const nombresCategoria = {
  Hardware: "🔧 Hardware",
  Perifericos: "🖱️ Periféricos",
  Internet: "🌐 Internet",
  Almacenamiento: "💾 Almacenamiento",
  Software: "💿 Software",
  Dispositivos: "📱 Dispositivos"
};

/** Colores de rareza */
const coloresRareza = {
  Comun: "#4CAF50",
  Rara: "#2196F3",
  Epica: "#9C27B0",
  Legendaria: "#FF9800"
};
