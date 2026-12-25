/**
 * ============================================================================
 * CONFIGURACIÓN DE "NOCHEBUENA 2026"
 * ============================================================================
 * Edita únicamente este archivo para personalizar textos, enlaces, menú,
 * música y fotos sin tocar el HTML ni el CSS.
 *
 * CONSEJO DE PREVISUALIZACIÓN:
 * Puedes probar ambos modos sin cambiar este archivo añadiendo ?modo=recuerdo
 * o ?modo=cena al final de la URL en tu navegador.
 */

window.NOCHEBUENA_CONFIG = {
  /**
   * MODO DE LA WEB:
   * - "cena"     -> Para la noche del 24 de diciembre (enfocada en subir fotos, menú y música).
   * - "recuerdo" -> A partir del 25 de diciembre (muestra la foto de grupo oficial arriba
   *                 y la galería de "Mejores Momentos").
   */
  modo: "cena",

  // Datos generales y metadatos
  meta: {
    tituloNavegador: "Nochebuena 2026 · Álbum Familiar",
    descripcion: "Recuerdos, fotos, menú y música de nuestra cena de Nochebuena 2026."
  },

  // 1. Cabecera (Hero)
  cabecera: {
    etiqueta: "24 de diciembre · Familia",
    titulo: "Nochebuena 2026",
    subtituloCena: "Una noche para disfrutar, brindar y guardar cada recuerdo.",
    subtituloRecuerdo: "Gracias por una noche inolvidable. Aquí quedan nuestros mejores momentos.",

    // Foto destacada que aparece arriba en modo "recuerdo"
    fotoGrupo: {
      src: "assets/img/foto-grupo.svg", // Sustituye por ej. "assets/img/foto-grupo.jpg"
      alt: "Foto de grupo oficial de la familia en Nochebuena 2026",
      pie: "Foto oficial de familia · Nochebuena 2026"
    }
  },

  // 2. Acciones Principales (Álbum de Google Fotos)
  album: {
    urlGoogleFotos: "https://photos.app.goo.gl/jUo5HahDVxb4D5Wy9",
    botonVer: {
      icono: "📸",
      texto: "Ver fotos y vídeos"
    },
    botonSubir: {
      icono: "⬆️",
      texto: "Subir mis fotos de hoy",
      textoRecuerdo: "Añadir más fotos al álbum"
    },
    ayudaSubir: "Al abrir el álbum, pulsa el icono de + o 'Añadir fotos' para compartir tus recuerdos."
  },

  // 2b. Carrusel automático en el inicio (lleva directo al álbum de Google Fotos)
  carrusel: {
    mostrar: true,
    autoplayMs: 4200, // Tiempo entre fotos en milisegundos (0 = manual)
    etiqueta: "Recuerdos de Nochebuena 2026",
    textoAccion: "Toca cualquier foto para abrir el álbum en Google Fotos",
    /**
     * Añade aquí tus fotos reales (guardadas en assets/img/, ej. "assets/img/carrusel-01.jpg").
     * Mientras esté vacío [], mostrará automáticamente las fotos de `momentos.fotos`.
     */
    fotos: []
  },

  // 3. Sección "El Menú de esta Noche"
  menu: {
    mostrar: true,              // Cambia a false si no quieres mostrar el menú
    mostrarEnRecuerdo: true,    // Cambia a false si quieres ocultarlo en modo "recuerdo"
    abiertoPorDefecto: false,   // true = desplegado al abrir la web; false = tarjeta desplegable cerrada
    titulo: "Carta de Nochebuena",
    subtitulo: "Pulsa para ver los pases, votar tus platos y ver el ranking",
    notaCarta: "Puntúa cada plato del 1 al 5 ★ para sacar la media familiar y el Ranking de la noche.",
    // Sistema de puntuación (1 a 5 estrellas) y media compartida
    votaciones: {
      activas: true,
      /**
       * OPCIONAL (para media compartida real entre los 12 móviles):
       * Pega aquí la URL de tu Google Apps Script (ver google-apps-script/votaciones.gs).
       * Si se deja vacío (""), funciona igualmente en local para probar en tu móvil.
       */
      urlApi: "https://script.google.com/macros/s/AKfycbzbxzxSBLP4kzZQOrdZ9lSUJfdxnaXgjZ-3vo0LBdM5xD62lehQ6Y5D2X4fOyThAUnj3Q/exec"
    },
    secciones: [
      {
        id: "aperitivos",
        etiquetaCorta: "Aperitivos",
        icono: "🦐",
        categoria: "Aperitivos y Primeros",
        subtitulo: "Para compartir al centro y empezar celebrando",
        imagen: "assets/img/menu-aperitivos.jpg",
        imagenAlt: "Mesa navideña con marisco, gamba roja, ostras, zamburiñas y tabla de embutidos",
        platos: [
          {
            nombre: "Ensaladillas variadas",
            detalle: "Acompañadas de marineras con anchoas",
            etiqueta: "Clásico"
          },
          {
            nombre: "Gamba roja a la plancha",
            detalle: "A la plancha con un toque de sal",
            etiqueta: "Del mar"
          },
          {
            nombre: "Bocas de cangrejo",
            detalle: "Frescas y listas para disfrutar",
            etiqueta: "Del mar"
          },
          {
            nombre: "Tostas de ahumados",
            detalle: "Estilo Tuc con queso parmesano rallado por encima",
            etiqueta: "Bocado"
          },
          {
            nombre: "Tabla de embutidos",
            detalle: "Variedad de quesos, jamón, lomo, frutos secos y uva",
            etiqueta: "Ibérico"
          },
          {
            nombre: "Tostas de foie",
            detalle: "Sobre pan con cebolla caramelizada y jamón serrano",
            etiqueta: "Gourmet"
          },
          {
            nombre: "Mojama y hueva",
            detalle: "Salazones tradicionales del Mediterráneo",
            etiqueta: "Del mar"
          },
          {
            nombre: "Zamburiñas",
            detalle: "Delicadas y llenas de sabor",
            etiqueta: "Del mar"
          },
          {
            nombre: "Ostras",
            detalle: "Frescas para brindar",
            etiqueta: "Del mar"
          }
        ]
      },
      {
        id: "postres",
        etiquetaCorta: "Postres",
        icono: "🍰",
        categoria: "Postres",
        subtitulo: "El toque dulce para cerrar la cena",
        imagen: "assets/img/menu-postres.jpg",
        imagenAlt: "Tarta de queso casera, panettone navideño y dulces variados",
        platos: [
          {
            nombre: "Tarta de queso casera",
            detalle: "Horneada, cremosa y hecha en casa",
            etiqueta: "Casera"
          },
          {
            nombre: "Panettone",
            detalle: "Esponjoso clásico de Navidad",
            etiqueta: "Navidad"
          },
          {
            nombre: "Dulces varios",
            detalle: "Surtido navideño para compartir al centro",
            etiqueta: "Tradición"
          },
          {
            nombre: "Piña",
            detalle: "Fresca y natural para aligerar la cena",
            etiqueta: "Fruta"
          }
        ]
      },
      {
        id: "bebidas",
        etiquetaCorta: "Bebidas",
        icono: "🍷",
        categoria: "Bodega y Bebidas",
        subtitulo: "Para acompañar cada bocado",
        imagen: "assets/img/menu-bebidas.jpg",
        imagenAlt: "Copas de vino tinto, blanco, vermut y cerveza en mesa navideña",
        platos: [
          {
            nombre: "Vermut",
            detalle: "Ideal para abrir el apetito",
            etiqueta: "Aperitivo"
          },
          {
            nombre: "Cerveza",
            detalle: "También disponible sin alcohol",
            etiqueta: "Con / 0,0"
          },
          {
            nombre: "Vino blanco",
            detalle: "Bien frío para el marisco y los salazones",
            etiqueta: "Bodega"
          },
          {
            nombre: "Vino tinto",
            detalle: "Perfecto para los embutidos y el foie",
            etiqueta: "Bodega"
          },
          {
            nombre: "Cava",
            detalle: "Bien frío para el brindis de Nochebuena",
            etiqueta: "Brindis"
          },
          {
            nombre: "Agua",
            detalle: "Esperando confirmación… 😉",
            etiqueta: "Pendiente"
          }
        ]
      },
      {
        id: "sobremesa",
        etiquetaCorta: "Sobremesa",
        icono: "☕",
        categoria: "Café y Sobremesa",
        subtitulo: "Para alargar la noche sin prisas",
        imagen: "assets/img/menu-sobremesa.jpg",
        imagenAlt: "Café de especialidad y copa de bebida espirituosa con luz cálida",
        platos: [
          {
            nombre: "Café de especialidad",
            detalle: "Recién hecho para acompañar los postres",
            etiqueta: "Especialidad"
          },
          {
            nombre: "Bebidas espirituosas",
            detalle: "Copas y licores para brindar por el 2026",
            etiqueta: "Sobremesa"
          }
        ]
      }
    ]
  },

  // 4. Sección "Banda Sonora"
  musica: {
    mostrar: true,              // Cambia a false si no quieres mostrar la playlist
    mostrarReproductorSpotify: true, // Muestra la miniatura y reproductor oficial de Spotify
    titulo: "Banda Sonora de la Cena",
    descripcion: "Escucha un adelanto aquí o ábrela completa en Spotify.",
    textoBoton: "Abrir playlist en Spotify",
    urlPlaylist: "https://open.spotify.com/playlist/3YiEZrH9jT1zcCLGHo9XAU?si=QfmdDgG_QwO9C4yxvYyg6Q&utm_source=copy-link&pt=261d9fe12b7482b6e7aba5a4272fb388&pi=pFNcPStnQBChq&sci=spotify%3Acard-config%3A2N69sMv5zuOsH3mWBqDZlb"
  },

  // 5. Sección "Mejores Momentos"
  momentos: {
    titulo: "Mejores Momentos",
    subtitulo: "Toca cualquier foto para verla en grande",
    // Qué hacer en modo "cena": "aviso" (muestra mensaje breve) u "ocultar" (oculta la sección)
    enModoCena: "aviso",
    mensajeModoCena: "Aquí aparecerán nuestras mejores fotos mañana.",

    // Galería de 6 a 8 fotos guardadas localmente en /assets/img/
    fotos: [
      {
        src: "assets/img/momento-01.svg",
        alt: "Brindis de bienvenida antes de empezar la cena",
        pie: "El primer brindis de la noche"
      },
      {
        src: "assets/img/momento-02.svg",
        alt: "La mesa puesta con velas y decoración navideña",
        pie: "Todo listo para sentarnos a la mesa"
      },
      {
        src: "assets/img/momento-03.svg",
        alt: "Risas en la cocina preparando los últimos platos",
        pie: "El equipo de cocina en acción"
      },
      {
        src: "assets/img/momento-04.svg",
        alt: "Momento de los postres y turrones en familia",
        pie: "Llegó la hora dulce"
      },
      {
        src: "assets/img/momento-05.svg",
        alt: "Abriendo los llaveros NFC junto al árbol de Navidad",
        pie: "El detalle de este año junto al árbol"
      },
      {
        src: "assets/img/momento-06.svg",
        alt: "Sobremesa cantando villancicos y recordando anécdotas",
        pie: "Sobremesa eterna y muchas risas"
      }
    ]
  },

  // 6. El robo del Grinch (Pop-up de bienvenida + Reto colaborativo + Minijuego)
  grinch: {
    activo: true,                  // Cambia a false si quieres desactivar el juego y el bloqueo
    bloquearWebHastaDerrotar: true,// Bloquea el contenido de la web hasta romper todos los candados
    imagenTravieso: "assets/img/grinch-travieso.jpg",
    imagenDerrotado: "assets/img/grinch-derrotado.jpg",
    tituloLock: "El Robo del Grinch",
    subtituloLock: "¡He escondido Nochebuena 2026 bajo 5 candados!",
    introLock: "Si queréis recuperar las fotos, la carta y la música, tendréis que descifrar estos 5 acertijos navideños en familia.",
    mensajeBienvenidaPrimera: "¡Vaya, vaya! ¿Otro humano con un disquete mágico? Esta noche me he apoderado de Nochebuena 2026. Dime cómo te llamas y demuestra si tu familia puede descifrar mis 5 enigmas.",
    mensajeBienvenidaRepetida: "¡Otra vez por aquí{nombre}! Parece que mis enigmas os hacen pensar… ¡Solo quedan {restantes} candados para recuperar vuestra cena!",
    mensajeVictoriaPrimera: "¡Argh! ¡Me habéis ganado esta vez! Habéis trabajado en equipo y mi corazón ha crecido tres tallas. ¡Que disfrutéis de Nochebuena 2026 y de mi minijuego secreto!",
    mensajeVictoriaRepetida: "¡Hola de nuevo{nombre}! Esta noche ya me derrotasteis… ¡Pasadlo en grande, subid muchas fotos y probad a batir el récord de Memoria Navideña!",
    // Nota: en modo "recuerdo" (día 25), no vuelve a bloquear la web automáticamente
    bloquearEnRecuerdo: false,
    // 5 acertijos navideños más ingeniosos para resolver en familia
    acertijos: [
      {
        id: "candado-noche",
        titulo: "Candado 1 · El Secreto del Tiempo",
        icono: "⏳",
        pregunta: "Nací antes de que el año termine, pero solo existo mientras la noche se vuelve larga y la mesa se llena. Me nombran como una promesa amable aunque nadie pueda verme de día. Si me pronuncias bien, abro el recuerdo de cada diciembre.",
        pista: "No soy un objeto, sino la noche que reúne a la familia cada 24 de diciembre.",
        respuestas: ["nochebuena", "la nochebuena", "noche buena"]
      },
      {
        id: "candado-guia",
        titulo: "Candado 2 · La Guía Silenciosa",
        icono: "🧭",
        pregunta: "No tengo mapa ni brújula, tampoco hablo ni doy órdenes, pero viajé con tres sabios sin perder el rumbo. Solo brillo cuando todos miran hacia arriba y la oscuridad parece más grande.",
        pista: "Suele coronar lo más alto del árbol de Navidad.",
        respuestas: ["estrella", "la estrella", "estrella de belen", "la estrella de belen", "estrella belen"]
      },
      {
        id: "candado-voz",
        titulo: "Candado 3 · La Voz de la Fiesta",
        icono: "🔔",
        pregunta: "Tengo lengua pero nunca pruebo la cena; vivo colgada y solo canto cuando alguien me sacude. Cuando mi eco se mezcla con la nieve y el brindis, hasta el Grinch sabe que llegó diciembre.",
        pista: "Acompaña a muchos villancicos y suele adornarse con un lazo rojo.",
        respuestas: ["campana", "la campana", "campanas", "las campanas", "cascabel", "cascabeles"]
      },
      {
        id: "candado-visitante",
        titulo: "Candado 4 · El Visitante Efímero",
        icono: "❄️",
        pregunta: "Llego del cielo sin alas y caigo sin hacer ruido. Nunca repito dos veces el mismo vestido, soy blanco como la mesa de fiesta y desaparezco en cuanto me prestas tu calor.",
        pista: "Mira caer el fondo de esta misma pantalla…",
        respuestas: ["copo de nieve", "copo", "un copo de nieve", "copos de nieve", "nieve", "la nieve"]
      },
      {
        id: "candado-truco",
        titulo: "Candado 5 · El Último Truco del Grinch",
        icono: "🗝️",
        pregunta: "No tengo llave ni forma, pero esta noche me lleváis en el bolsillo dentro de un disquete. Cuando alguien vuelve a abrirme tiempo después, devuelvo intacto lo que ya no puede repetirse.",
        pista: "Es justo lo que venimos a crear esta noche… y lo que veréis al volver el día 25.",
        respuestas: ["recuerdo", "el recuerdo", "recuerdos", "los recuerdos", "memoria", "la memoria"]
      }
    ],
    // Juegos de sobremesa desbloqueados tras derrotar al Grinch (sin descargar apps)
    minijuego: {
      activo: true,
      titulo: "Juegos de Sobremesa",
      subtitulo: "Para jugar todos juntos desde el móvil, sin descargar nada.",
      // 1. Memoria Navideña (parejas)
      parejas: ["🥂", "🎄", "💾", "🦐", "🍰", "⭐"],
      // 2. Adivina con Gestos (películas, Navidad y acciones)
      gestos: {
        segundosRonda: 60,
        tarjetas: [
          { texto: "Solo en casa", categoria: "Películas" },
          { texto: "El Grinch", categoria: "Películas" },
          { texto: "Love Actually", categoria: "Películas" },
          { texto: "Frozen", categoria: "Películas" },
          { texto: "Titanic", categoria: "Películas" },
          { texto: "El Rey León", categoria: "Películas" },
          { texto: "Harry Potter", categoria: "Películas" },
          { texto: "Parque Jurásico", categoria: "Películas" },
          { texto: "E.T. el Extraterrestre", categoria: "Películas" },
          { texto: "Shrek", categoria: "Películas" },
          { texto: "Piratas del Caribe", categoria: "Películas" },
          { texto: "Regreso al Futuro", categoria: "Películas" },
          { texto: "Indiana Jones", categoria: "Películas" },
          { texto: "Spider-Man", categoria: "Películas" },
          { texto: "La Bella y la Bestia", categoria: "Películas" },
          { texto: "Montar el árbol de Navidad", categoria: "Navidad" },
          { texto: "Comer uvas en las campanadas", categoria: "Navidad" },
          { texto: "Abrir un regalo que no te gusta", categoria: "Navidad" },
          { texto: "Papá Noel atascado en la chimenea", categoria: "Navidad" },
          { texto: "Cantar villancicos con zambomba", categoria: "Navidad" },
          { texto: "Partir turrón muy duro", categoria: "Navidad" },
          { texto: "Hacer un muñeco de nieve", categoria: "Navidad" },
          { texto: "Pelar gambas muy calientes", categoria: "Acciones" },
          { texto: "Quedarse dormido en el sofá tras comer", categoria: "Acciones" },
          { texto: "Acercar el móvil al disquete NFC", categoria: "Acciones" },
          { texto: "Hacer una foto de grupo con temporizador", categoria: "Acciones" },
          { texto: "Servir cava sin que se salga la espuma", categoria: "Acciones" }
        ]
      },
      // 3. El Impostor (tipo Among Us en persona, pasando el móvil)
      impostor: {
        palabras: [
          { palabra: "Árbol de Navidad", categoria: "Decoración" },
          { palabra: "Turrón", categoria: "Dulces" },
          { palabra: "Cava", categoria: "Bebidas" },
          { palabra: "Gamba roja", categoria: "La cena" },
          { palabra: "Disquete NFC", categoria: "El regalo" },
          { palabra: "Papá Noel", categoria: "Personajes" },
          { palabra: "El Grinch", categoria: "Personajes" },
          { palabra: "Belén", categoria: "Decoración" },
          { palabra: "Panettone", categoria: "Dulces" },
          { palabra: "Ostras", categoria: "La cena" },
          { palabra: "Chimenea", categoria: "En casa" },
          { palabra: "Reyes Magos", categoria: "Personajes" },
          { palabra: "Villancico", categoria: "Ambiente" },
          { palabra: "Tarta de queso", categoria: "Dulces" }
        ]
      }
    }
  },

  // 7. Pie de página
  pie: {
    dedicatoria: "Con todo nuestro cariño, para que esta noche nos acompañe todo el año.",
    anio: "2026"
  },

  // Efecto visual de nieve (se desactiva automáticamente si el móvil tiene "Reducir movimiento")
  nieve: {
    activa: true,
    cantidad: 32 // Valor bajo para máxima fluidez y mínimo consumo de batería
  }
};
