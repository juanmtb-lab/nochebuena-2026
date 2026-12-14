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
    // ⚠️ IMPORTANTE: Sustituye esta URL por el enlace real de tu Álbum Compartido de Google Fotos
    urlGoogleFotos: "https://photos.app.goo.gl/REEMPLAZA-CON-TU-ENLACE",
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
    titulo: "El Menú de esta Noche",
    subtitulo: "Hecho con cariño para brindar juntos",
    secciones: [
      {
        categoria: "Para picar y compartir",
        platos: [
          "Jamón ibérico de bellota y tabla de quesos curados",
          "Langostinos a la plancha con sal en escamas",
          "Crema suave de marisco con picatostes caseros"
        ]
      },
      {
        categoria: "Plato principal",
        platos: [
          "Cordero asado a baja temperatura con patatas panadera",
          "Alternativa: Lubina al horno con verduras asadas"
        ]
      },
      {
        categoria: "Postres y sobremesa",
        platos: [
          "Tarta de queso al horno con frutos rojos",
          "Surtido de turrones, polvorones y mazapanes",
          "Cava, sidra y café para el brindis"
        ]
      }
    ]
  },

  // 4. Sección "Banda Sonora"
  musica: {
    mostrar: true,              // Cambia a false si no quieres mostrar la playlist
    titulo: "Banda Sonora de la Cena",
    descripcion: "Clásicos navideños y canciones para la sobremesa.",
    textoBoton: "Abrir playlist en Spotify",
    // ⚠️ Sustituye por el enlace real a tu playlist de Spotify o YouTube Music
    urlPlaylist: "https://open.spotify.com/playlist/37i9dQZF1DX0Yxoavh5qJV"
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
