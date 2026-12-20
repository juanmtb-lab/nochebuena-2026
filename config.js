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
        imagenAlt: "Mesa navideña con marisco, gamba roja, ostras, vieiras y tabla de embutidos",
        platos: [
          {
            nombre: "Ensaladilla rusa",
            detalle: "Acompañada de marineras con anchoas",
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
            nombre: "Pata de pulpo",
            detalle: "Tierna y en su punto",
            etiqueta: "Del mar"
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
            nombre: "Vieiras",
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
        imagenAlt: "Tiramisú artesanal, panettone navideño y dulces variados",
        platos: [
          {
            nombre: "Tiramisú",
            detalle: "Cremoso, suave y con su punto de cacao",
            etiqueta: "Dulce"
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

  // 6. Pie de página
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
