/**
 * ============================================================================
 * LÓGICA DE "NOCHEBUENA 2026"
 * ============================================================================
 * Renderiza todo el contenido desde config.js, controla el modo "cena" /
 * "recuerdo", el visor lightbox nativo y la animación sutil de nieve.
 */

(function () {
  "use strict";

  const cfg = window.NOCHEBUENA_CONFIG;
  if (!cfg) {
    console.error("No se encontró window.NOCHEBUENA_CONFIG. Revisa config.js.");
    return;
  }

  // Permite previsualizar con ?modo=recuerdo o ?modo=cena en la URL
  function resolverModo() {
    const params = new URLSearchParams(window.location.search);
    const modoUrl = params.get("modo");
    if (modoUrl === "cena" || modoUrl === "recuerdo") {
      return modoUrl;
    }
    return cfg.modo === "recuerdo" ? "recuerdo" : "cena";
  }

  const modoActual = resolverModo();
  const esRecuerdo = modoActual === "recuerdo";
  document.documentElement.dataset.modo = modoActual;

  const $ = (id) => document.getElementById(id);

  /* --------------------------------------------------------------------------
     0. METADATOS
     -------------------------------------------------------------------------- */
  if (cfg.meta?.tituloNavegador) {
    document.title = cfg.meta.tituloNavegador;
  }
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && cfg.meta?.descripcion) {
    metaDesc.setAttribute("content", cfg.meta.descripcion);
  }

  /* --------------------------------------------------------------------------
     1. CABECERA (HERO) + FOTO DE GRUPO EN MODO "RECUERDO"
     -------------------------------------------------------------------------- */
  $("hero-eyebrow").textContent = cfg.cabecera.etiqueta || "";
  $("hero-title").textContent = cfg.cabecera.titulo || "Nochebuena 2026";
  $("hero-subtitle").textContent = esRecuerdo
    ? cfg.cabecera.subtituloRecuerdo
    : cfg.cabecera.subtituloCena;

  const groupPhotoCard = $("hero-group-photo");
  if (esRecuerdo && cfg.cabecera.fotoGrupo?.src) {
    const groupImg = $("hero-group-img");
    const groupCaption = $("hero-group-caption");
    groupImg.src = cfg.cabecera.fotoGrupo.src;
    groupImg.alt = cfg.cabecera.fotoGrupo.alt || "Foto de grupo oficial";
    groupCaption.textContent = cfg.cabecera.fotoGrupo.pie || "";
    groupCaption.hidden = !cfg.cabecera.fotoGrupo.pie;
    groupPhotoCard.hidden = false;

    $("hero-group-photo-btn").addEventListener("click", () => {
      abrirLightbox(
        [
          {
            src: cfg.cabecera.fotoGrupo.src,
            alt: cfg.cabecera.fotoGrupo.alt || "Foto de grupo oficial",
            pie: cfg.cabecera.fotoGrupo.pie || ""
          }
        ],
        0
      );
    });
  }

  /* --------------------------------------------------------------------------
     2. ACCIONES PRINCIPALES (GOOGLE FOTOS)
     -------------------------------------------------------------------------- */
  const albumUrl = cfg.album.urlGoogleFotos || "#";
  const btnVer = $("btn-ver-fotos");
  const btnSubir = $("btn-subir-fotos");

  btnVer.href = albumUrl;
  $("btn-ver-icono").textContent = cfg.album.botonVer.icono || "📸";
  $("btn-ver-texto").textContent = cfg.album.botonVer.texto || "Ver fotos y vídeos";

  btnSubir.href = albumUrl;
  $("btn-subir-icono").textContent = cfg.album.botonSubir.icono || "⬆️";
  $("btn-subir-texto").textContent =
    esRecuerdo && cfg.album.botonSubir.textoRecuerdo
      ? cfg.album.botonSubir.textoRecuerdo
      : cfg.album.botonSubir.texto || "Subir mis fotos de hoy";

  $("album-ayuda").textContent = cfg.album.ayudaSubir || "";

  /* --------------------------------------------------------------------------
     3. EL MENÚ DE ESTA NOCHE (OPCIONAL)
     -------------------------------------------------------------------------- */
  const mostrarMenu =
    Boolean(cfg.menu?.mostrar) && (!esRecuerdo || cfg.menu.mostrarEnRecuerdo !== false);

  if (mostrarMenu && Array.isArray(cfg.menu.secciones) && cfg.menu.secciones.length > 0) {
    const sectionMenu = $("section-menu");
    const menuDetails = $("menu-details");
    const menuContent = $("menu-content");

    $("menu-title").textContent = cfg.menu.titulo || "El Menú de esta Noche";
    $("menu-subtitle").textContent = cfg.menu.subtitulo || "";
    $("menu-subtitle").hidden = !cfg.menu.subtitulo;

    if (cfg.menu.abiertoPorDefecto && !esRecuerdo) {
      menuDetails.open = true;
    }

    const fragment = document.createDocumentFragment();
    cfg.menu.secciones.forEach((seccion) => {
      const group = document.createElement("div");
      group.className = "menu-group";

      const heading = document.createElement("h3");
      heading.className = "menu-category";
      heading.textContent = seccion.categoria;
      group.appendChild(heading);

      const list = document.createElement("ul");
      list.className = "menu-list";

      (seccion.platos || []).forEach((plato) => {
        const item = document.createElement("li");
        item.className = "menu-item";
        item.textContent = plato;
        list.appendChild(item);
      });

      group.appendChild(list);
      fragment.appendChild(group);
    });

    menuContent.appendChild(fragment);
    sectionMenu.hidden = false;
  }

  /* --------------------------------------------------------------------------
     4. BANDA SONORA (OPCIONAL)
     -------------------------------------------------------------------------- */
  if (cfg.musica?.mostrar && cfg.musica.urlPlaylist) {
    $("musica-title").textContent = cfg.musica.titulo || "Banda Sonora";
    $("musica-desc").textContent = cfg.musica.descripcion || "";
    $("musica-desc").hidden = !cfg.musica.descripcion;
    $("btn-musica").href = cfg.musica.urlPlaylist;
    $("btn-musica-texto").textContent = cfg.musica.textoBoton || "Abrir playlist";
    $("section-musica").hidden = false;
  }

  /* --------------------------------------------------------------------------
     5. MEJORES MOMENTOS (GALERÍA EN "RECUERDO" / AVISO EN "CENA")
     -------------------------------------------------------------------------- */
  const sectionMomentos = $("section-momentos");
  const momentosSubtitle = $("momentos-subtitle");
  const momentosAviso = $("momentos-aviso");
  const momentosGrid = $("momentos-grid");
  const fotosMomentos = Array.isArray(cfg.momentos?.fotos) ? cfg.momentos.fotos : [];

  $("momentos-title").textContent = cfg.momentos?.titulo || "Mejores Momentos";

  if (esRecuerdo && fotosMomentos.length > 0) {
    momentosSubtitle.textContent = cfg.momentos.subtitulo || "";
    momentosSubtitle.hidden = !cfg.momentos.subtitulo;

    const fragment = document.createDocumentFragment();
    fotosMomentos.forEach((foto, indice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "moment-tile";
      btn.setAttribute("aria-label", foto.pie ? `Ver foto: ${foto.pie}` : `Ver foto ${indice + 1}`);

      const img = document.createElement("img");
      img.src = foto.src;
      img.alt = foto.alt || foto.pie || `Momento ${indice + 1}`;
      img.loading = "lazy";
      img.decoding = "async";

      btn.appendChild(img);
      btn.addEventListener("click", () => abrirLightbox(fotosMomentos, indice));
      fragment.appendChild(btn);
    });

    momentosGrid.appendChild(fragment);
    momentosGrid.hidden = false;
    sectionMomentos.hidden = false;
  } else if (!esRecuerdo && cfg.momentos?.enModoCena === "aviso") {
    momentosSubtitle.hidden = true;
    momentosAviso.textContent =
      cfg.momentos.mensajeModoCena || "Aquí aparecerán nuestras mejores fotos mañana.";
    momentosAviso.hidden = false;
    sectionMomentos.hidden = false;
  }

  /* --------------------------------------------------------------------------
     6. PIE DE PÁGINA
     -------------------------------------------------------------------------- */
  $("footer-dedicatoria").textContent = cfg.pie?.dedicatoria || "";
  $("footer-anio").textContent = cfg.pie?.anio ? `Nochebuena · ${cfg.pie.anio}` : "";

  /* --------------------------------------------------------------------------
     LIGHTBOX NATIVO (<dialog>) CON TECLADO Y GESTOS TÁCTILES (SWIPE)
     -------------------------------------------------------------------------- */
  const lightbox = $("lightbox");
  const lbImg = $("lightbox-img");
  const lbCaption = $("lightbox-caption");
  const lbCounter = $("lightbox-counter");
  const lbClose = $("lightbox-close");
  const lbPrev = $("lightbox-prev");
  const lbNext = $("lightbox-next");

  let lbFotos = [];
  let lbIndice = 0;
  let touchStartX = 0;

  function renderLightbox() {
    const actual = lbFotos[lbIndice];
    if (!actual) return;

    lbImg.src = actual.src;
    lbImg.alt = actual.alt || actual.pie || "";
    lbCaption.textContent = actual.pie || "";
    lbCaption.hidden = !actual.pie;

    const varias = lbFotos.length > 1;
    lbCounter.textContent = varias ? `${lbIndice + 1} / ${lbFotos.length}` : "";
    lbPrev.hidden = !varias;
    lbNext.hidden = !varias;
  }

  function abrirLightbox(listaFotos, indiceInicial) {
    lbFotos = listaFotos;
    lbIndice = indiceInicial;
    renderLightbox();

    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
    lbClose.focus();
  }

  function cerrarLightbox() {
    if (typeof lightbox.close === "function" && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
    }
  }

  function moverLightbox(delta) {
    if (lbFotos.length <= 1) return;
    lbIndice = (lbIndice + delta + lbFotos.length) % lbFotos.length;
    renderLightbox();
  }

  lbClose.addEventListener("click", cerrarLightbox);
  lbPrev.addEventListener("click", () => moverLightbox(-1));
  lbNext.addEventListener("click", () => moverLightbox(1));

  // Cerrar al tocar fuera de la foto o los botones
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) {
      cerrarLightbox();
    }
  });

  // Navegación por teclado
  lightbox.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      moverLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      moverLightbox(1);
    }
  });

  // Deslizar izquierda/derecha en móvil
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      if (e.changedTouches.length === 1) {
        touchStartX = e.changedTouches[0].clientX;
      }
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const diffX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diffX) > 48) {
        moverLightbox(diffX < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  /* --------------------------------------------------------------------------
     EFECTO DE NIEVE SUTIL Y LIGERO (RESPETANDO prefers-reduced-motion)
     -------------------------------------------------------------------------- */
  function iniciarNieve() {
    const canvas = $("snow-canvas");
    if (!canvas || !cfg.nieve?.activa) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animId = null;
    const cantidad = Math.min(Math.max(Number(cfg.nieve.cantidad) || 28, 10), 60);
    const copos = [];

    function redimensionar() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function crearCopo(aleatorioY) {
      return {
        x: Math.random() * width,
        y: aleatorioY ? Math.random() * height : -10,
        radio: 1 + Math.random() * 2.1,
        velocidadY: 0.35 + Math.random() * 0.65,
        oscilacion: Math.random() * Math.PI * 2,
        velocidadOscilacion: 0.008 + Math.random() * 0.012,
        opacidad: 0.16 + Math.random() * 0.34
      };
    }

    redimensionar();
    for (let i = 0; i < cantidad; i++) {
      copos.push(crearCopo(true));
    }

    function dibujar() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < copos.length; i++) {
        const c = copos[i];
        c.y += c.velocidadY;
        c.oscilacion += c.velocidadOscilacion;
        c.x += Math.sin(c.oscilacion) * 0.35;

        if (c.y > height + 8) {
          copos[i] = crearCopo(false);
          continue;
        }
        if (c.x > width + 8) c.x = -8;
        if (c.x < -8) c.x = width + 8;

        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 249, 250, ${c.opacidad.toFixed(2)})`;
        ctx.fill();
      }

      animId = window.requestAnimationFrame(dibujar);
    }

    function pausar() {
      if (animId !== null) {
        window.cancelAnimationFrame(animId);
        animId = null;
      }
    }

    function reanudar() {
      if (animId === null && !document.hidden && !motionQuery.matches) {
        animId = window.requestAnimationFrame(dibujar);
      }
    }

    window.addEventListener("resize", redimensionar, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pausar();
      else reanudar();
    });

    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", (e) => {
        if (e.matches) {
          pausar();
          ctx.clearRect(0, 0, width, height);
        } else {
          reanudar();
        }
      });
    }

    reanudar();
  }

  iniciarNieve();
})();
