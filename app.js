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
  const urlParams = new URLSearchParams(window.location.search);
  const modoPrueba = urlParams.get("prueba") === "1";
  document.documentElement.dataset.modo = modoActual;
  if (modoPrueba) {
    document.documentElement.dataset.prueba = "1";
    const bannerPrueba = document.createElement("div");
    bannerPrueba.className = "test-mode-banner";
    bannerPrueba.textContent = "🧪 Modo prueba (cero rastros) — nada se guarda en tu móvil ni en Google Sheets";
    document.body.prepend(bannerPrueba);
  }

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

  // Insignia dinámica de estado / cuenta atrás
  const statusPill = $("hero-status-pill");
  if (statusPill) {
    if (esRecuerdo) {
      statusPill.textContent = "✨ Recuerdo de Nochebuena 2026";
      statusPill.hidden = false;
    } else {
      const hoy = new Date();
      const fechaCena = new Date(2026, 11, 24); // 24 de diciembre de 2026
      const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
      const diffDias = Math.round((fechaCena - inicioHoy) / 86400000);
      if (diffDias > 1) {
        statusPill.textContent = `✨ Faltan ${diffDias} días para brindar juntos`;
        statusPill.hidden = false;
      } else if (diffDias === 1) {
        statusPill.textContent = "✨ ¡Mañana es Nochebuena!";
        statusPill.hidden = false;
      } else if (diffDias === 0) {
        statusPill.textContent = "🥂 ¡Hoy es Nochebuena!";
        statusPill.hidden = false;
      }
    }
  }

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
     2b. CARRUSEL AUTOMÁTICO DE FOTOS (ENLACE DIRECTO A GOOGLE FOTOS)
     -------------------------------------------------------------------------- */
  function iniciarCarrusel() {
    const carCfg = cfg.carrusel;
    const section = $("section-carrusel");
    if (!carCfg || carCfg.mostrar === false || !section) return;

    const fotos =
      Array.isArray(carCfg.fotos) && carCfg.fotos.length > 0
        ? carCfg.fotos
        : Array.isArray(cfg.momentos?.fotos)
          ? cfg.momentos.fotos
          : [];

    if (fotos.length === 0) return;

    $("carousel-eyebrow").textContent = carCfg.etiqueta || "Recuerdos de Nochebuena 2026";
    const linkNote = $("carousel-link-note");
    linkNote.href = albumUrl;
    linkNote.textContent = (carCfg.textoAccion || "Toca cualquier foto para abrir el álbum") + " →";

    const viewport = $("carousel-viewport");
    const track = $("carousel-track");
    const dotsWrap = $("carousel-dots");
    const prevBtn = $("carousel-prev");
    const nextBtn = $("carousel-next");
    const counterEl = $("carousel-counter");

    track.textContent = "";
    dotsWrap.textContent = "";

    fotos.forEach((foto, idx) => {
      const slide = document.createElement("a");
      slide.className = "carousel-slide";
      slide.href = albumUrl;
      slide.target = "_blank";
      slide.rel = "noopener noreferrer";
      slide.setAttribute(
        "aria-label",
        foto.pie ? `${foto.pie} — Abrir álbum en Google Fotos` : `Foto ${idx + 1} — Abrir álbum en Google Fotos`
      );

      const img = document.createElement("img");
      img.src = foto.src;
      img.alt = foto.alt || foto.pie || `Recuerdo ${idx + 1}`;
      img.loading = idx === 0 ? "eager" : "lazy";
      img.decoding = "async";
      slide.appendChild(img);

      const overlay = document.createElement("div");
      overlay.className = "carousel-slide-overlay";

      const caption = document.createElement("span");
      caption.className = "carousel-caption";
      caption.textContent = foto.pie || "";
      overlay.appendChild(caption);

      const pill = document.createElement("span");
      pill.className = "carousel-open-pill";
      pill.textContent = "Ver álbum ↗";
      overlay.appendChild(pill);

      slide.appendChild(overlay);
      track.appendChild(slide);

      if (fotos.length > 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot" + (idx === 0 ? " is-active" : "");
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", `Ir a la foto ${idx + 1}`);
        dot.addEventListener("click", () => {
          irASlide(idx);
          reiniciarAutoplay();
        });
        dotsWrap.appendChild(dot);
      }
    });

    const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));
    let indice = 0;
    let autoplayId = null;
    let touchStartX = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const autoplayMs = Number(carCfg.autoplayMs) || 0;

    function actualizarVista() {
      track.style.transform = `translateX(-${indice * 100}%)`;
      counterEl.textContent = fotos.length > 1 ? `${indice + 1} / ${fotos.length}` : "";
      dots.forEach((d, i) => d.classList.toggle("is-active", i === indice));
    }

    function irASlide(nuevo) {
      indice = (nuevo + fotos.length) % fotos.length;
      actualizarVista();
    }

    function pararAutoplay() {
      if (autoplayId !== null) {
        window.clearInterval(autoplayId);
        autoplayId = null;
      }
    }

    function reiniciarAutoplay() {
      pararAutoplay();
      if (fotos.length > 1 && autoplayMs > 0 && !reduceMotion && !document.hidden) {
        autoplayId = window.setInterval(() => irASlide(indice + 1), autoplayMs);
      }
    }

    const hayVarias = fotos.length > 1;
    prevBtn.hidden = !hayVarias;
    nextBtn.hidden = !hayVarias;
    dotsWrap.hidden = !hayVarias;
    counterEl.hidden = !hayVarias;

    prevBtn.addEventListener("click", () => {
      irASlide(indice - 1);
      reiniciarAutoplay();
    });

    nextBtn.addEventListener("click", () => {
      irASlide(indice + 1);
      reiniciarAutoplay();
    });

    viewport.addEventListener("mouseenter", pararAutoplay);
    viewport.addEventListener("mouseleave", reiniciarAutoplay);

    viewport.addEventListener(
      "touchstart",
      (e) => {
        if (e.changedTouches.length === 1) {
          touchStartX = e.changedTouches[0].clientX;
          pararAutoplay();
        }
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchend",
      (e) => {
        if (e.changedTouches.length === 1) {
          const diffX = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(diffX) > 40) {
            irASlide(diffX < 0 ? indice + 1 : indice - 1);
          }
        }
        reiniciarAutoplay();
      },
      { passive: true }
    );

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pararAutoplay();
      else reiniciarAutoplay();
    });

    actualizarVista();
    reiniciarAutoplay();
    section.hidden = false;
  }

  iniciarCarrusel();

  /* --------------------------------------------------------------------------
     3. EL MENÚ DE ESTA NOCHE (CARTA INTERACTIVA + PUNTUACIONES Y RANKING)
     -------------------------------------------------------------------------- */
  const mostrarMenu =
    Boolean(cfg.menu?.mostrar) && (!esRecuerdo || cfg.menu.mostrarEnRecuerdo !== false);

  if (mostrarMenu && Array.isArray(cfg.menu.secciones) && cfg.menu.secciones.length > 0) {
    const sectionMenu = $("section-menu");
    const menuDetails = $("menu-details");
    const menuContent = $("menu-content");

    $("menu-title").textContent = cfg.menu.titulo || "Carta de Nochebuena";
    $("menu-subtitle").textContent = cfg.menu.subtitulo || "";
    $("menu-subtitle").hidden = !cfg.menu.subtitulo;

    if (cfg.menu.abiertoPorDefecto && !esRecuerdo) {
      menuDetails.open = true;
    }

    const votacionesActivas = cfg.menu.votaciones?.activas !== false;
    const apiUrl = (cfg.menu.votaciones?.urlApi || "").trim();
    const modoRemoto = !modoPrueba && votacionesActivas && apiUrl.length > 0;

    const VOTES_STORAGE_KEY = "nochebuena2026_votos_v1";
    const VOTER_ID_KEY = "nochebuena2026_voter_id";

    // Identificador anónimo por dispositivo para actualizar el voto sin duplicarlo
    function obtenerVoterId() {
      if (modoPrueba) return "v-prueba-local";
      try {
        let id = window.localStorage.getItem(VOTER_ID_KEY);
        if (!id) {
          id =
            "v-" +
            Date.now().toString(36) +
            "-" +
            Math.random().toString(36).slice(2, 10);
          window.localStorage.setItem(VOTER_ID_KEY, id);
        }
        return id;
      } catch (_) {
        return "v-anon-" + Math.random().toString(36).slice(2, 10);
      }
    }

    const voterId = obtenerVoterId();
    const misVotos = {};
    let statsRemotas = {}; // { dishId: { avg: 4.8, count: 6 } }
    let cargandoRemoto = false;

    if (!modoPrueba) {
      try {
        const guardados = JSON.parse(window.localStorage.getItem(VOTES_STORAGE_KEY) || "{}");
        if (guardados && typeof guardados === "object") {
          Object.keys(guardados).forEach((k) => {
            const val = Number(guardados[k]);
            if (val >= 1 && val <= 5) misVotos[k] = val;
          });
        }
      } catch (_) {
        // Ignora si el navegador bloquea localStorage
      }
    }

    function guardarMisVotos() {
      if (modoPrueba) return;
      try {
        window.localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(misVotos));
      } catch (_) {
        // Ignora en modo privado estricto
      }
    }

    const seccionesNormalizadas = cfg.menu.secciones.map((seccion, idx) => ({
      id: seccion.id || `sec-${idx}`,
      etiquetaCorta: seccion.etiquetaCorta || seccion.categoria,
      icono: seccion.icono || "",
      categoria: seccion.categoria,
      subtitulo: seccion.subtitulo || "",
      imagen: seccion.imagen || "",
      imagenAlt: seccion.imagenAlt || seccion.categoria,
      platos: (seccion.platos || []).map((plato, pIdx) => {
        if (typeof plato === "string") {
          return {
            id: `${seccion.id || idx}-${pIdx}`,
            nombre: plato,
            detalle: "",
            etiqueta: "",
            categoria: seccion.categoria
          };
        }
        return {
          id: `${seccion.id || idx}-${pIdx}`,
          nombre: plato.nombre || "",
          detalle: plato.detalle || "",
          etiqueta: plato.etiqueta || "",
          categoria: seccion.categoria
        };
      })
    }));

    function obtenerStatPlato(dishId) {
      if (modoRemoto && statsRemotas[dishId]) {
        return statsRemotas[dishId];
      }
      if (misVotos[dishId]) {
        return { avg: misVotos[dishId], count: 1 };
      }
      return null;
    }

    function contarPlatosConVoto() {
      let total = 0;
      seccionesNormalizadas.forEach((s) => {
        s.platos.forEach((p) => {
          if (obtenerStatPlato(p.id)) total++;
        });
      });
      return total;
    }

    function formatearNota(num) {
      return Number(num).toFixed(1).replace(".", ",");
    }

    async function cargarStatsRemotas() {
      if (!modoRemoto) return;
      cargandoRemoto = true;
      try {
        const res = await fetch(apiUrl, { method: "GET" });
        const data = await res.json();
        if (data && data.ok && data.stats) {
          statsRemotas = data.stats;
        }
      } catch (err) {
        console.warn("No se pudieron cargar las medias en directo:", err);
      } finally {
        cargandoRemoto = false;
        renderTabs();
        renderSecciones();
      }
    }

    async function enviarVoto(plato, puntuacion) {
      misVotos[plato.id] = puntuacion;
      guardarMisVotos();
      renderTabs();
      renderSecciones();

      if (!modoRemoto) return;

      try {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            voterId,
            dishId: plato.id,
            dishName: plato.nombre,
            score: puntuacion
          })
        });
        const data = await res.json();
        if (data && data.ok && data.stats) {
          statsRemotas = data.stats;
          renderTabs();
          renderSecciones();
        }
      } catch (err) {
        console.warn("No se pudo enviar el voto al servidor:", err);
      }
    }

    let filtroActivo = "todo";

    if (cfg.menu.notaCarta && votacionesActivas) {
      const helper = document.createElement("p");
      helper.className = "menu-helper";
      helper.textContent = cfg.menu.notaCarta;
      menuContent.appendChild(helper);
    }

    const tabsNav = document.createElement("div");
    tabsNav.className = "menu-tabs";
    tabsNav.setAttribute("role", "tablist");
    tabsNav.setAttribute("aria-label", "Filtrar carta por pase");
    menuContent.appendChild(tabsNav);

    const sectionsContainer = document.createElement("div");
    sectionsContainer.className = "menu-sections";
    menuContent.appendChild(sectionsContainer);

    function renderTabs() {
      tabsNav.textContent = "";
      const tabs = [
        { id: "todo", label: "Carta completa", count: null },
        ...seccionesNormalizadas.map((s) => ({
          id: s.id,
          label: s.icono ? `${s.icono} ${s.etiquetaCorta}` : s.etiquetaCorta,
          count: null
        }))
      ];

      if (votacionesActivas) {
        tabs.push({
          id: "ranking",
          label: "🏆 Ranking",
          count: contarPlatosConVoto()
        });
      }

      tabs.forEach((tab) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "menu-tab" + (filtroActivo === tab.id ? " is-active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", filtroActivo === tab.id ? "true" : "false");

        const spanLabel = document.createElement("span");
        spanLabel.textContent = tab.label;
        btn.appendChild(spanLabel);

        if (tab.count !== null && tab.count > 0) {
          const badge = document.createElement("span");
          badge.className = "menu-tab-count";
          badge.textContent = String(tab.count);
          btn.appendChild(badge);
        }

        btn.addEventListener("click", () => {
          filtroActivo = tab.id;
          renderTabs();
          renderSecciones();
        });

        tabsNav.appendChild(btn);
      });
    }

    function renderRanking(fragment) {
      const todos = [];
      seccionesNormalizadas.forEach((s) => {
        s.platos.forEach((p) => {
          const stat = obtenerStatPlato(p.id);
          if (stat && stat.count > 0) {
            todos.push({
              ...p,
              avg: stat.avg,
              count: stat.count,
              miNota: misVotos[p.id] || 0
            });
          }
        });
      });

      todos.sort((a, b) => b.avg - a.avg || b.count - a.count || a.nombre.localeCompare(b.nombre));

      const card = document.createElement("article");
      card.className = "ranking-card";

      const header = document.createElement("div");
      header.className = "ranking-header";

      const headerText = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "ranking-title";
      title.textContent = "Los favoritos de Nochebuena";
      headerText.appendChild(title);

      const modeNote = document.createElement("p");
      modeNote.className = "ranking-sub";
      modeNote.textContent = modoRemoto
        ? "Media familiar en directo entre todos los móviles"
        : "Tus puntuaciones guardadas en este móvil";
      headerText.appendChild(modeNote);
      header.appendChild(headerText);

      if (modoRemoto) {
        const refreshBtn = document.createElement("button");
        refreshBtn.type = "button";
        refreshBtn.className = "ranking-refresh-btn";
        refreshBtn.textContent = cargandoRemoto ? "…" : "↻";
        refreshBtn.setAttribute("aria-label", "Actualizar medias");
        refreshBtn.addEventListener("click", cargarStatsRemotas);
        header.appendChild(refreshBtn);
      }

      card.appendChild(header);

      if (todos.length === 0) {
        const empty = document.createElement("p");
        empty.className = "menu-empty-favs";
        empty.textContent =
          "Aún no hay puntuaciones. Vuelve a la carta y puntúa tus platos del 1 al 5 ★ para inaugurar el ranking.";
        card.appendChild(empty);
        fragment.appendChild(card);
        return;
      }

      const list = document.createElement("ol");
      list.className = "ranking-list";

      const medallas = ["🥇", "🥈", "🥉"];
      todos.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "ranking-row" + (idx < 3 ? " is-top" : "");

        const pos = document.createElement("span");
        pos.className = "ranking-pos";
        pos.textContent = idx < 3 ? medallas[idx] : `#${idx + 1}`;
        li.appendChild(pos);

        const body = document.createElement("div");
        body.className = "ranking-body";

        const top = document.createElement("div");
        top.className = "ranking-top";

        const name = document.createElement("span");
        name.className = "ranking-name";
        name.textContent = item.nombre;
        top.appendChild(name);

        const score = document.createElement("span");
        score.className = "ranking-score";
        score.textContent = `${formatearNota(item.avg)} ★`;
        top.appendChild(score);

        body.appendChild(top);

        const meta = document.createElement("div");
        meta.className = "ranking-meta";
        const votosTexto = item.count === 1 ? "1 voto" : `${item.count} votos`;
        meta.textContent = `${item.categoria} · ${votosTexto}`;
        body.appendChild(meta);

        const barTrack = document.createElement("div");
        barTrack.className = "ranking-bar-track";
        const barFill = document.createElement("div");
        barFill.className = "ranking-bar-fill";
        barFill.style.width = `${Math.min(100, Math.round((item.avg / 5) * 100))}%`;
        barTrack.appendChild(barFill);
        body.appendChild(barTrack);

        li.appendChild(body);
        list.appendChild(li);
      });

      card.appendChild(list);
      fragment.appendChild(card);
    }

    function renderSecciones() {
      sectionsContainer.textContent = "";
      const fragment = document.createDocumentFragment();

      if (filtroActivo === "ranking" && votacionesActivas) {
        renderRanking(fragment);
        sectionsContainer.appendChild(fragment);
        return;
      }

      seccionesNormalizadas.forEach((seccion) => {
        if (filtroActivo !== "todo" && filtroActivo !== seccion.id) {
          return;
        }
        if (seccion.platos.length === 0) return;

        const group = document.createElement("article");
        group.className = "menu-group";

        if (seccion.imagen) {
          const banner = document.createElement("div");
          banner.className = "menu-banner";

          const img = document.createElement("img");
          img.src = seccion.imagen;
          img.alt = seccion.imagenAlt;
          img.loading = "lazy";
          img.decoding = "async";
          banner.appendChild(img);

          const overlay = document.createElement("div");
          overlay.className = "menu-banner-overlay";

          const heading = document.createElement("h3");
          heading.className = "menu-category";
          heading.textContent = seccion.categoria;
          overlay.appendChild(heading);

          if (seccion.subtitulo) {
            const sub = document.createElement("p");
            sub.className = "menu-category-sub";
            sub.textContent = seccion.subtitulo;
            overlay.appendChild(sub);
          }

          banner.appendChild(overlay);
          group.appendChild(banner);
        } else {
          const headerPlain = document.createElement("div");
          headerPlain.className = "menu-group-header-plain";

          const heading = document.createElement("h3");
          heading.className = "menu-category";
          heading.textContent = seccion.categoria;
          headerPlain.appendChild(heading);

          if (seccion.subtitulo) {
            const sub = document.createElement("p");
            sub.className = "menu-category-sub";
            sub.textContent = seccion.subtitulo;
            headerPlain.appendChild(sub);
          }

          group.appendChild(headerPlain);
        }

        const list = document.createElement("ul");
        list.className = "menu-list";

        seccion.platos.forEach((plato) => {
          const item = document.createElement("li");
          item.className = "menu-dish";

          const main = document.createElement("div");
          main.className = "menu-dish-main";

          const top = document.createElement("div");
          top.className = "menu-dish-top";

          const name = document.createElement("span");
          name.className = "menu-dish-name";
          name.textContent = plato.nombre;
          top.appendChild(name);

          if (plato.etiqueta) {
            const tag = document.createElement("span");
            tag.className = "menu-dish-tag";
            tag.textContent = plato.etiqueta;
            top.appendChild(tag);
          }

          main.appendChild(top);

          if (plato.detalle) {
            const detail = document.createElement("p");
            detail.className = "menu-dish-detail";
            detail.textContent = plato.detalle;
            main.appendChild(detail);
          }

          if (votacionesActivas) {
            const ratingRow = document.createElement("div");
            ratingRow.className = "dish-rating-row";

            const starsGroup = document.createElement("div");
            starsGroup.className = "star-picker";
            starsGroup.setAttribute("role", "group");
            starsGroup.setAttribute("aria-label", `Puntuar ${plato.nombre}`);

            const miNota = misVotos[plato.id] || 0;
            for (let s = 1; s <= 5; s++) {
              const starBtn = document.createElement("button");
              starBtn.type = "button";
              starBtn.className = "star-btn" + (s <= miNota ? " is-filled" : "");
              starBtn.textContent = s <= miNota ? "★" : "☆";
              starBtn.setAttribute("aria-label", `Puntuar ${plato.nombre} con ${s} de 5`);
              starBtn.setAttribute("aria-pressed", s === miNota ? "true" : "false");
              starBtn.addEventListener("click", () => enviarVoto(plato, s));
              starsGroup.appendChild(starBtn);
            }

            const stat = obtenerStatPlato(plato.id);
            const avgPill = document.createElement("span");
            avgPill.className = "dish-avg-pill" + (stat ? " has-votes" : "");
            if (stat) {
              avgPill.textContent = modoRemoto
                ? `${formatearNota(stat.avg)} ★ (${stat.count})`
                : `Tu nota: ${stat.avg}/5`;
            } else {
              avgPill.textContent = "Sin votos";
            }

            ratingRow.appendChild(starsGroup);
            ratingRow.appendChild(avgPill);
            main.appendChild(ratingRow);
          }

          item.appendChild(main);
          list.appendChild(item);
        });

        group.appendChild(list);
        fragment.appendChild(group);
      });

      sectionsContainer.appendChild(fragment);
    }

    renderTabs();
    renderSecciones();
    if (modoRemoto) {
      cargarStatsRemotas();
    }
    sectionMenu.hidden = false;
  }

  /* --------------------------------------------------------------------------
     4. BANDA SONORA (OPCIONAL + REPRODUCTOR / MINIATURA DE SPOTIFY)
     -------------------------------------------------------------------------- */
  if (cfg.musica?.mostrar && cfg.musica.urlPlaylist) {
    $("musica-title").textContent = cfg.musica.titulo || "Banda Sonora";
    $("musica-desc").textContent = cfg.musica.descripcion || "";
    $("musica-desc").hidden = !cfg.musica.descripcion;
    $("btn-musica").href = cfg.musica.urlPlaylist;
    $("btn-musica-texto").textContent = cfg.musica.textoBoton || "Abrir playlist";

    if (cfg.musica.mostrarReproductorSpotify !== false) {
      const match = cfg.musica.urlPlaylist.match(/open\.spotify\.com\/playlist\/([a-zA-Z0-9]+)/);
      if (match && match[1]) {
        const embedIframe = $("spotify-embed");
        const embedWrap = $("spotify-embed-wrap");
        embedIframe.src = `https://open.spotify.com/embed/playlist/${match[1]}?utm_source=generator&theme=0`;
        embedWrap.hidden = false;
      }
    }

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

  /* --------------------------------------------------------------------------
     7. EL ROBO DEL GRINCH (VISITAS, POP-UP, BLOQUEO, CONFETI Y MEMORIA)
     -------------------------------------------------------------------------- */
  function iniciarExperienciaGrinch() {
    const gCfg = cfg.grinch;
    if (!gCfg || !gCfg.activo) return;

    const mainPage = $("main-page");
    const lockScreen = $("grinch-lock-screen");
    const modal = $("grinch-modal");
    const modalImg = $("grinch-modal-img");
    const modalBadge = $("grinch-modal-badge");
    const modalTitle = $("grinch-modal-title");
    const modalText = $("grinch-modal-text");
    const nameWrap = $("grinch-name-wrap");
    const nameInput = $("grinch-name-input");
    const nameError = $("grinch-name-error");
    const modalCta = $("grinch-modal-cta");
    let modalRequiereNombre = false;

    if (nameInput && nameError) {
      nameInput.addEventListener("input", () => {
        if (nameInput.value.trim().length > 0) {
          nameError.hidden = true;
          nameError.textContent = "";
        }
      });
    }

    if (modal) {
      modal.addEventListener("cancel", (e) => {
        if (modalRequiereNombre && !nombreJugador) {
          e.preventDefault();
          if (nameError) {
            nameError.textContent = "Escribe tu nombre antes de empezar.";
            nameError.hidden = false;
          }
          if (nameInput) nameInput.focus();
        }
      });
    }

    const apiUrl = (cfg.menu?.votaciones?.urlApi || "").trim();
    const modoApi = !modoPrueba && apiUrl.length > 0;
    const acertijos = Array.isArray(gCfg.acertijos) ? gCfg.acertijos : [];
    const totalAcertijos = acertijos.length;

    const params = new URLSearchParams(window.location.search);
    const forzarDesbloqueo = params.get("desbloquear") === "1";
    const bloquearSegunModo =
      Boolean(gCfg.bloquearWebHastaDerrotar) &&
      (!esRecuerdo || gCfg.bloquearEnRecuerdo === true) &&
      !forzarDesbloqueo;

    const KEY_VISITAS = "nochebuena2026_visitas";
    const KEY_NOMBRE = "nochebuena2026_nombre";
    const KEY_RESUELTOS = "nochebuena2026_grinch_resueltos";
    const KEY_VOTER_ID = "nochebuena2026_voter_id";
    const KEY_MEM_BEST = "nochebuena2026_memoria_best";

    function leerStorage(key, fallback) {
      if (modoPrueba) return fallback;
      try {
        const val = window.localStorage.getItem(key);
        return val === null ? fallback : val;
      } catch (_) {
        return fallback;
      }
    }

    function escribirStorage(key, value) {
      if (modoPrueba) return;
      try {
        window.localStorage.setItem(key, value);
      } catch (_) {
        // Ignora en modo privado estricto
      }
    }

    let voterId = leerStorage(KEY_VOTER_ID, "");
    if (!voterId) {
      voterId = "v-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
      escribirStorage(KEY_VOTER_ID, voterId);
    }

    const visitasPrevias = Number(leerStorage(KEY_VISITAS, "0")) || 0;
    const numeroVisita = visitasPrevias + 1;
    const esPrimeraVisita = visitasPrevias === 0;
    escribirStorage(KEY_VISITAS, String(numeroVisita));

    let nombreJugador = leerStorage(KEY_NOMBRE, "").trim();
    let resueltos = {}; // { riddleId: { solvedBy, timestamp } }
    let apiSoportaJuego = false;
    let yaCelebrado = false;

    try {
      const guardados = JSON.parse(leerStorage(KEY_RESUELTOS, "{}"));
      if (guardados && typeof guardados === "object") resueltos = guardados;
    } catch (_) {
      resueltos = {};
    }

    let mejorMemoriaLocal = null;
    try {
      const bm = JSON.parse(leerStorage(KEY_MEM_BEST, "null"));
      if (bm && bm.moves > 0) mejorMemoriaLocal = bm;
    } catch (_) {
      mejorMemoriaLocal = null;
    }
    let mejorMemoriaRemota = null;

    function guardarResueltos() {
      escribirStorage(KEY_RESUELTOS, JSON.stringify(resueltos));
    }

    function normalizarTexto(txt) {
      return String(txt || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    }

    function contarResueltos() {
      return acertijos.filter((a) => Boolean(resueltos[a.id])).length;
    }

    function estaDerrotado() {
      if (totalAcertijos === 0) return true;
      return contarResueltos() >= totalAcertijos;
    }

    function nombreParaSaludo() {
      return nombreJugador ? `, ${nombreJugador}` : "";
    }

    function abrirModal(opciones) {
      modalImg.src = opciones.imagen;
      modalBadge.textContent = opciones.badge;
      modalTitle.textContent = opciones.titulo;
      modalText.textContent = opciones.texto;
      modalCta.textContent = opciones.cta;

      modalRequiereNombre = Boolean(opciones.pedirNombre);
      nameWrap.hidden = !modalRequiereNombre;
      if (nameError) {
        nameError.hidden = true;
        nameError.textContent = "";
      }
      if (modalRequiereNombre) {
        nameInput.value = nombreJugador;
      }

      modalCta.onclick = () => {
        if (modalRequiereNombre) {
          const limpio = nameInput.value.trim().slice(0, 28);
          if (!limpio) {
            if (nameError) {
              nameError.textContent = "Escribe tu nombre antes de empezar.";
              nameError.hidden = false;
            }
            nameInput.focus();
            return;
          }
          nombreJugador = limpio;
          escribirStorage(KEY_NOMBRE, nombreJugador);
          actualizarEtiquetaJugador();
        }
        modalRequiereNombre = false;
        if (typeof modal.close === "function" && modal.open) {
          modal.close();
        } else {
          modal.removeAttribute("open");
        }
        if (typeof opciones.onClose === "function") opciones.onClose();
      };

      if (typeof modal.showModal === "function") {
        if (!modal.open) modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
    }

    function lanzarConfeti() {
      const canvas = $("confetti-canvas");
      if (!canvas) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const colores = ["#D1AF64", "#F0E1BA", "#FAF7F2", "#8A6240", "#2A7B57", "#C84B31"];
      const piezas = [];
      function crearRafaga(cantidad, originX, originY, fuerzaY) {
        for (let i = 0; i < cantidad; i++) {
          piezas.push({
            x: originX + (Math.random() - 0.5) * w * 0.24,
            y: originY + (Math.random() - 0.5) * 40,
            vx: (Math.random() - 0.5) * 11,
            vy: -fuerzaY - Math.random() * 6.5,
            size: 5 + Math.random() * 7,
            color: colores[Math.floor(Math.random() * colores.length)],
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.28,
            life: 0,
            maxLife: 145 + Math.floor(Math.random() * 55)
          });
        }
      }

      crearRafaga(85, w * 0.5, h * 0.34, 6.5);
      window.setTimeout(() => crearRafaga(45, w * 0.22, h * 0.42, 7.5), 260);
      window.setTimeout(() => crearRafaga(45, w * 0.78, h * 0.42, 7.5), 480);

      let frames = 0;
      function anim() {
        frames++;
        ctx.clearRect(0, 0, w, h);
        for (let i = piezas.length - 1; i >= 0; i--) {
          const p = piezas[i];
          p.life++;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.2;
          p.rot += p.vrot;
          if (p.life >= p.maxLife || p.y > h + 30) {
            piezas.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }

        if (piezas.length > 0 || frames < 50) {
          window.requestAnimationFrame(anim);
        } else {
          ctx.clearRect(0, 0, w, h);
        }
      }
      window.requestAnimationFrame(anim);
    }

    function mostrarCelebracionVictoria() {
      const overlay = $("victory-overlay");
      const enterBtn = $("btn-victory-enter");
      if (!overlay) return;

      $("victory-grinch-img").src = gCfg.imagenDerrotado || "assets/img/grinch-derrotado.jpg";
      $("victory-badge").textContent = `🔓 ${totalAcertijos} / ${totalAcertijos} candados rotos`;
      $("victory-title").textContent = nombreJugador
        ? `¡Enhorabuena, ${nombreJugador}!`
        : "¡Enhorabuena, familia!";
      $("victory-wish").textContent = "¡Feliz Nochebuena 2026! 🎄";
      $("victory-text").textContent = gCfg.mensajeVictoriaPrimera;

      overlay.classList.remove("is-closing");
      overlay.hidden = false;
      lanzarConfeti();

      if (enterBtn) {
        enterBtn.onclick = () => {
          overlay.classList.add("is-closing");
          window.setTimeout(() => {
            overlay.hidden = true;
            overlay.classList.remove("is-closing");
          }, 420);
        };
        enterBtn.focus();
      }
    }

    function actualizarEtiquetaJugador() {
      const label = $("lock-player-label");
      if (!label) return;
      label.textContent = nombreJugador ? `Jugando como ${nombreJugador}` : "Equipo familiar";
    }

    function aplicarEstadoVisibilidad(celebrarSiAcabaDeGanar) {
      const derrotado = estaDerrotado();
      const debeBloquear = bloquearSegunModo && !derrotado;

      lockScreen.hidden = !debeBloquear;
      mainPage.hidden = debeBloquear;

      if (derrotado && celebrarSiAcabaDeGanar && !yaCelebrado) {
        yaCelebrado = true;
        mostrarCelebracionVictoria();
      }

      if (!debeBloquear && gCfg.minijuego?.activo) {
        iniciarMinijuegoMemoria();
      }
    }

    function renderLockScreen() {
      $("lock-title").textContent = gCfg.tituloLock || "El Robo del Grinch";
      $("lock-subtitle").textContent = gCfg.subtituloLock || "";
      $("lock-intro").textContent = gCfg.introLock || "";
      $("lock-grinch-img").src = gCfg.imagenTravieso || "assets/img/grinch-travieso.jpg";
      actualizarEtiquetaJugador();

      const hechos = contarResueltos();
      const pct = totalAcertijos > 0 ? Math.round((hechos / totalAcertijos) * 100) : 100;
      $("lock-progress-count").textContent = `${hechos} / ${totalAcertijos} candados`;
      $("lock-progress-fill").style.width = `${pct}%`;

      $("lock-sync-note").textContent = apiSoportaJuego
        ? "Progreso compartido en directo entre todos los móviles de la familia."
        : "Cada candado que rompáis abre paso a la web de Nochebuena 2026.";

      const list = $("riddles-list");
      list.textContent = "";

      acertijos.forEach((a) => {
        const info = resueltos[a.id];
        const card = document.createElement("article");
        card.className = "riddle-card" + (info ? " is-solved" : "");

        const head = document.createElement("div");
        head.className = "riddle-head";

        const title = document.createElement("h2");
        title.className = "riddle-title";
        title.textContent = `${a.icono || "🔒"} ${a.titulo}`;
        head.appendChild(title);

        const badge = document.createElement("span");
        badge.className = "riddle-badge";
        badge.textContent = info ? "✓ Roto" : "🔒 Cerrado";
        head.appendChild(badge);
        card.appendChild(head);

        const q = document.createElement("p");
        q.className = "riddle-question";
        q.textContent = a.pregunta;
        card.appendChild(q);

        if (info) {
          const meta = document.createElement("p");
          meta.className = "riddle-solved-meta";
          meta.textContent = `Resuelto por ${info.solvedBy || "la familia"}`;
          card.appendChild(meta);
        } else {
          const hintText = document.createElement("p");
          hintText.className = "riddle-hint-text";
          hintText.textContent = `💡 Pista: ${a.pista || ""}`;
          hintText.hidden = true;

          const form = document.createElement("form");
          form.className = "riddle-form";

          const input = document.createElement("input");
          input.type = "text";
          input.className = "riddle-input";
          input.placeholder = "Escribe la respuesta...";
          input.setAttribute("aria-label", `Respuesta para ${a.titulo}`);
          form.appendChild(input);

          const submit = document.createElement("button");
          submit.type = "submit";
          submit.className = "riddle-submit";
          submit.textContent = "Probar";
          form.appendChild(submit);

          const tools = document.createElement("div");
          tools.className = "riddle-tools";

          const hintBtn = document.createElement("button");
          hintBtn.type = "button";
          hintBtn.className = "riddle-hint-btn";
          hintBtn.textContent = "Ver pista";
          hintBtn.addEventListener("click", () => {
            hintText.hidden = !hintText.hidden;
            hintBtn.textContent = hintText.hidden ? "Ver pista" : "Ocultar pista";
          });
          tools.appendChild(hintBtn);

          const feedback = document.createElement("span");
          feedback.className = "riddle-feedback";
          tools.appendChild(feedback);

          form.addEventListener("submit", (e) => {
            e.preventDefault();
            const intento = normalizarTexto(input.value);
            if (!intento) {
              feedback.textContent = "Escribe una respuesta primero";
              return;
            }
            const validas = (a.respuestas || []).map(normalizarTexto);
            if (validas.includes(intento)) {
              const autor = nombreJugador || "Un familiar";
              resueltos[a.id] = { solvedBy: autor, timestamp: new Date().toISOString() };
              guardarResueltos();
              enviarCandadoRemoto(a.id, autor);
              renderLockScreen();
              aplicarEstadoVisibilidad(estaDerrotado());
            } else {
              feedback.textContent = "¡Jeje, casi! Prueba otra vez";
            }
          });

          card.appendChild(form);
          card.appendChild(hintText);
          card.appendChild(tools);
        }

        list.appendChild(card);
      });
    }

    async function enviarCandadoRemoto(riddleId, playerName) {
      if (!modoApi) return;
      try {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "solveRiddle",
            riddleId,
            playerName,
            voterId
          })
        });
        const data = await res.json();
        if (data && data.ok && data.game && data.game.solved) {
          apiSoportaJuego = true;
          resueltos = { ...resueltos, ...data.game.solved };
          guardarResueltos();
          renderLockScreen();
          aplicarEstadoVisibilidad(false);
        }
      } catch (err) {
        console.warn("No se pudo sincronizar el candado:", err);
      }
    }

    async function sincronizarEstadoRemoto() {
      if (!modoApi) return;
      try {
        const res = await fetch(apiUrl, { method: "GET" });
        const data = await res.json();
        if (data && data.ok) {
          if (data.game && data.game.solved) {
            apiSoportaJuego = true;
            const antes = estaDerrotado();
            resueltos = { ...resueltos, ...data.game.solved };
            guardarResueltos();
            renderLockScreen();
            aplicarEstadoVisibilidad(!antes && estaDerrotado());
          }
          if (data.minigame && data.minigame.best) {
            mejorMemoriaRemota = data.minigame.best;
            actualizarTextoMejorMemoria();
          }
        }
      } catch (err) {
        console.warn("No se pudo leer el progreso compartido:", err);
      }
    }

    /* ----- Minijuego extra: Memoria Navideña ----- */
    let memoriaInicializada = false;

    function actualizarTextoMejorMemoria() {
      const el = $("memory-best");
      if (!el) return;
      const best = mejorMemoriaRemota || mejorMemoriaLocal;
      if (best && best.moves > 0) {
        el.textContent = `${best.moves} int.`;
        el.title = best.playerName
          ? `Récord de ${best.playerName}: ${best.moves} intentos en ${best.seconds}s`
          : `${best.moves} intentos en ${best.seconds}s`;
      } else {
        el.textContent = "—";
      }
    }

    function iniciarMinijuegoMemoria() {
      const section = $("section-minijuego");
      if (!section) return;
      section.hidden = false;

      if (memoriaInicializada) {
        actualizarTextoMejorMemoria();
        return;
      }
      memoriaInicializada = true;

      $("minijuego-title").textContent = gCfg.minijuego.titulo || "Juegos de Sobremesa";
      $("minijuego-subtitle").textContent = gCfg.minijuego.subtitulo || "";

      // Pestañas de Juegos de Sobremesa (Gestos / El Impostor / Memoria)
      const tabBtns = section.querySelectorAll("[data-game-tab]");
      const panels = {
        gestos: $("game-panel-gestos"),
        impostor: $("game-panel-impostor"),
        memoria: $("game-panel-memoria")
      };

      tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.gameTab;
          tabBtns.forEach((b) => {
            const active = b.dataset.gameTab === target;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", active ? "true" : "false");
          });
          Object.keys(panels).forEach((key) => {
            if (panels[key]) panels[key].hidden = key !== target;
          });
        });
      });

      /* ----- Juego 1: Adivina con Gestos ----- */
      const gestosCfg = gCfg.minijuego.gestos || {};
      const gestosDuracion = Number(gestosCfg.segundosRonda) || 60;
      const gestosTarjetas = Array.isArray(gestosCfg.tarjetas) ? gestosCfg.tarjetas : [];
      const gestosCatBtns = section.querySelectorAll("[data-gestos-cat]");
      const gestosBadge = $("gestos-cat-badge");
      const gestosPrompt = $("gestos-prompt");
      const gestosTimerEl = $("gestos-timer");
      const gestosScoreEl = $("gestos-score");
      const btnGestosTimer = $("btn-gestos-timer");
      const btnGestosHit = $("btn-gestos-hit");
      const btnGestosNext = $("btn-gestos-next");

      let gestosCat = "Todas";
      let gestosCola = [];
      let gestosScore = 0;
      let gestosRestante = gestosDuracion;
      let gestosInterval = null;

      function rellenarColaGestos() {
        const filtradas =
          gestosCat === "Todas"
            ? gestosTarjetas
            : gestosTarjetas.filter((t) => t.categoria === gestosCat);
        const copia = filtradas.slice();
        for (let i = copia.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        gestosCola = copia;
      }

      function sacarTarjetaGestos() {
        if (gestosTarjetas.length === 0) return;
        if (gestosCola.length === 0) rellenarColaGestos();
        const card = gestosCola.pop();
        if (!card) return;
        gestosBadge.textContent = card.categoria || "Gestos";
        gestosPrompt.textContent = card.texto || "";
      }

      function pararTimerGestos() {
        if (gestosInterval !== null) {
          window.clearInterval(gestosInterval);
          gestosInterval = null;
        }
      }

      function pintarTimerGestos() {
        gestosTimerEl.textContent = `${gestosRestante}s`;
        const pill = gestosTimerEl.closest(".gestos-hud-pill");
        if (pill) pill.classList.toggle("is-urgent", gestosRestante <= 10 && gestosRestante > 0);
      }

      function reiniciarRondaGestos() {
        pararTimerGestos();
        gestosRestante = gestosDuracion;
        pintarTimerGestos();
        btnGestosTimer.textContent = `⏱️ Iniciar ${gestosDuracion}s`;
      }

      gestosCatBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          gestosCat = btn.dataset.gestosCat || "Todas";
          gestosCatBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          gestosCola = [];
          sacarTarjetaGestos();
        });
      });

      btnGestosTimer.addEventListener("click", () => {
        if (gestosInterval !== null) {
          reiniciarRondaGestos();
          return;
        }
        gestosScore = 0;
        gestosScoreEl.textContent = "0";
        gestosRestante = gestosDuracion;
        pintarTimerGestos();
        sacarTarjetaGestos();
        btnGestosTimer.textContent = "⏹ Detener ronda";

        gestosInterval = window.setInterval(() => {
          gestosRestante--;
          pintarTimerGestos();
          if (gestosRestante <= 0) {
            pararTimerGestos();
            btnGestosTimer.textContent = `⏱️ Nueva ronda (${gestosDuracion}s)`;
            gestosBadge.textContent = "¡Tiempo!";
            gestosPrompt.textContent = `Ronda terminada: ${gestosScore} aciertos`;
            if (typeof navigator.vibrate === "function") {
              navigator.vibrate([180, 90, 180]);
            }
          }
        }, 1000);
      });

      btnGestosHit.addEventListener("click", () => {
        gestosScore++;
        gestosScoreEl.textContent = String(gestosScore);
        sacarTarjetaGestos();
      });

      btnGestosNext.addEventListener("click", sacarTarjetaGestos);
      if (gestosTarjetas.length > 0) sacarTarjetaGestos();
      pintarTimerGestos();

      /* ----- Juego 2: El Impostor (tipo Among Us en persona) ----- */
      const impPalabras = Array.isArray(gCfg.minijuego.impostor?.palabras)
        ? gCfg.minijuego.impostor.palabras
        : [{ palabra: "Árbol de Navidad", categoria: "Decoración" }];

      const impSetup = $("impostor-setup");
      const impTurn = $("impostor-turn");
      const impDebate = $("impostor-debate");
      const impCountEl = $("impostor-count");
      const impPlayerNum = $("impostor-player-num");
      const impRoleTitle = $("impostor-role-title");
      const impRoleDetail = $("impostor-role-detail");
      const btnImpReveal = $("btn-imp-reveal");
      const btnImpHide = $("btn-imp-hide");
      const impRevealResult = $("impostor-reveal-result");
      const btnImpShowWinner = $("btn-imp-show-winner");

      let impTotal = 6;
      let impActual = 1;
      let impIndiceImpostor = 1;
      let impCartaActual = impPalabras[0];

      $("btn-imp-minus").addEventListener("click", () => {
        impTotal = Math.max(3, impTotal - 1);
        impCountEl.textContent = String(impTotal);
      });

      $("btn-imp-plus").addEventListener("click", () => {
        impTotal = Math.min(12, impTotal + 1);
        impCountEl.textContent = String(impTotal);
      });

      function mostrarTurnoImpostor() {
        impPlayerNum.textContent = `Jugador ${impActual} de ${impTotal}`;
        impRoleTitle.classList.remove("is-impostor");
        impRoleTitle.textContent = "Pasa el móvil y pulsa para ver tu papel";
        impRoleDetail.hidden = true;
        btnImpReveal.hidden = false;
        btnImpHide.hidden = true;
      }

      $("btn-imp-start").addEventListener("click", () => {
        impActual = 1;
        impIndiceImpostor = Math.floor(Math.random() * impTotal) + 1;
        impCartaActual = impPalabras[Math.floor(Math.random() * impPalabras.length)];
        impSetup.hidden = true;
        impDebate.hidden = true;
        impTurn.hidden = false;
        mostrarTurnoImpostor();
      });

      btnImpReveal.addEventListener("click", () => {
        const esImpostor = impActual === impIndiceImpostor;
        if (esImpostor) {
          impRoleTitle.classList.add("is-impostor");
          impRoleTitle.textContent = "🕵️ ¡Eres el IMPOSTOR!";
          impRoleDetail.textContent = `Disimula sin que te descubran. Pista de categoría: ${impCartaActual.categoria}`;
        } else {
          impRoleTitle.classList.remove("is-impostor");
          impRoleTitle.textContent = `Palabra: ${impCartaActual.palabra}`;
          impRoleDetail.textContent = `Categoría: ${impCartaActual.categoria}. Da una pista sutil sin regalarla.`;
        }
        impRoleDetail.hidden = false;
        btnImpReveal.hidden = true;
        btnImpHide.textContent =
          impActual < impTotal ? "🙈 Ocultar y pasar al siguiente" : "🙈 Ocultar y empezar debate";
        btnImpHide.hidden = false;
      });

      btnImpHide.addEventListener("click", () => {
        if (impActual < impTotal) {
          impActual++;
          mostrarTurnoImpostor();
        } else {
          impTurn.hidden = true;
          impDebate.hidden = false;
          impRevealResult.hidden = true;
          btnImpShowWinner.hidden = false;
        }
      });

      btnImpShowWinner.addEventListener("click", () => {
        impRevealResult.textContent = `El Impostor era el Jugador ${impIndiceImpostor}. La palabra secreta era «${impCartaActual.palabra}».`;
        impRevealResult.hidden = false;
        btnImpShowWinner.hidden = true;
      });

      $("btn-imp-new").addEventListener("click", () => {
        impDebate.hidden = true;
        impTurn.hidden = true;
        impSetup.hidden = false;
      });

      /* ----- Juego 3: Memoria Navideña ----- */
      const iconos =
        Array.isArray(gCfg.minijuego.parejas) && gCfg.minijuego.parejas.length >= 4
          ? gCfg.minijuego.parejas.slice(0, 6)
          : ["🥂", "🎄", "💾", "🦐", "🍰", "⭐"];

      const grid = $("memory-grid");
      const movesEl = $("memory-moves");
      const timeEl = $("memory-time");
      const statusEl = $("memory-status");
      const resetBtn = $("btn-memory-reset");

      let mazo = [];
      let volteadas = [];
      let emparejadas = 0;
      let movimientos = 0;
      let segundos = 0;
      let timerId = null;
      let bloqueado = false;

      function barajar(arr) {
        const copia = arr.slice();
        for (let i = copia.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
      }

      function detenerTimer() {
        if (timerId !== null) {
          window.clearInterval(timerId);
          timerId = null;
        }
      }

      function iniciarTimerSiFalta() {
        if (timerId !== null) return;
        timerId = window.setInterval(() => {
          segundos++;
          timeEl.textContent = `${segundos}s`;
        }, 1000);
      }

      async function guardarPartida(moves, secs) {
        const localMejor = mejorMemoriaLocal;
        if (!localMejor || moves < localMejor.moves || (moves === localMejor.moves && secs < localMejor.seconds)) {
          mejorMemoriaLocal = { playerName: nombreJugador || "Tú", moves, seconds: secs };
          escribirStorage(KEY_MEM_BEST, JSON.stringify(mejorMemoriaLocal));
          actualizarTextoMejorMemoria();
        }

        if (!modoApi) return;
        try {
          const res = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "saveMemory",
              playerName: nombreJugador || "Familia",
              voterId,
              moves,
              seconds: secs
            })
          });
          const data = await res.json();
          if (data && data.ok && data.minigame && data.minigame.best) {
            mejorMemoriaRemota = data.minigame.best;
            actualizarTextoMejorMemoria();
          }
        } catch (_) {
          // Ignora silenciosamente si el script aún no se ha actualizado
        }
      }

      function crearPartida() {
        detenerTimer();
        mazo = barajar([...iconos, ...iconos]);
        volteadas = [];
        emparejadas = 0;
        movimientos = 0;
        segundos = 0;
        bloqueado = false;

        movesEl.textContent = "0";
        timeEl.textContent = "0s";
        statusEl.textContent = "";
        actualizarTextoMejorMemoria();
        grid.textContent = "";

        mazo.forEach((icono, idx) => {
          const card = document.createElement("button");
          card.type = "button";
          card.className = "memory-card";
          card.textContent = "★";
          card.dataset.index = String(idx);
          card.dataset.icon = icono;
          card.setAttribute("aria-label", `Carta ${idx + 1}`);

          card.addEventListener("click", () => {
            if (bloqueado || card.classList.contains("is-flipped") || card.classList.contains("is-matched")) {
              return;
            }
            iniciarTimerSiFalta();
            card.classList.add("is-flipped");
            card.textContent = icono;
            volteadas.push(card);

            if (volteadas.length === 2) {
              movimientos++;
              movesEl.textContent = String(movimientos);
              const [c1, c2] = volteadas;

              if (c1.dataset.icon === c2.dataset.icon) {
                c1.classList.add("is-matched");
                c2.classList.add("is-matched");
                volteadas = [];
                emparejadas++;

                if (emparejadas === iconos.length) {
                  detenerTimer();
                  statusEl.textContent = `¡Genial${nombreParaSaludo()}! Completado en ${movimientos} intentos y ${segundos}s.`;
                  guardarPartida(movimientos, segundos);
                  lanzarConfeti();
                }
              } else {
                bloqueado = true;
                window.setTimeout(() => {
                  c1.classList.remove("is-flipped");
                  c2.classList.remove("is-flipped");
                  c1.textContent = "★";
                  c2.textContent = "★";
                  volteadas = [];
                  bloqueado = false;
                }, 650);
              }
            }
          });

          grid.appendChild(card);
        });
      }

      resetBtn.addEventListener("click", crearPartida);
      crearPartida();
    }

    // Permitir cambiar el nombre desde la pantalla de bloqueo
    const btnChangePlayer = $("btn-change-player");
    if (btnChangePlayer) {
      btnChangePlayer.addEventListener("click", () => {
        abrirModal({
          imagen: gCfg.imagenTravieso || "assets/img/grinch-travieso.jpg",
          badge: "Identificación",
          titulo: "¿Cómo te llamo?",
          texto: "Así podré saludarte por tu nombre cuando vuelvas y apuntar qué candados rompes.",
          cta: "Guardar nombre",
          pedirNombre: true
        });
      });
    }

    // Arranque inicial: render + visibilidad + pop-up según 1.ª visita o repetida
    renderLockScreen();
    aplicarEstadoVisibilidad(false);

    const derrotadoAhora = estaDerrotado();
    const restantes = Math.max(0, totalAcertijos - contarResueltos());

    if (params.get("victoria") === "1") {
      lockScreen.hidden = true;
      mainPage.hidden = false;
      if (gCfg.minijuego?.activo) iniciarMinijuegoMemoria();
      mostrarCelebracionVictoria();
    } else if (!forzarDesbloqueo) {
      if (!derrotadoAhora && bloquearSegunModo) {
        abrirModal({
          imagen: gCfg.imagenTravieso || "assets/img/grinch-travieso.jpg",
          badge: "El Robo del Grinch",
          titulo: esPrimeraVisita
            ? "¡Alto ahí! He bloqueado la cena"
            : `¡Otra vez por aquí${nombreParaSaludo()}!`,
          texto: esPrimeraVisita
            ? gCfg.mensajeBienvenidaPrimera
            : gCfg.mensajeBienvenidaRepetida
                .replace("{nombre}", nombreParaSaludo())
                .replace("{restantes}", String(restantes)),
          cta: esPrimeraVisita ? "¡Aceptar el reto!" : "Seguir rompiendo candados",
          pedirNombre: esPrimeraVisita || !nombreJugador
        });
      } else if (esPrimeraVisita) {
        abrirModal({
          imagen: gCfg.imagenDerrotado || "assets/img/grinch-derrotado.jpg",
          badge: "Nochebuena 2026",
          titulo: "¡Bienvenido a Nochebuena 2026!",
          texto: gCfg.mensajeVictoriaPrimera,
          cta: "Entrar a la web",
          pedirNombre: true
        });
      } else {
        abrirModal({
          imagen: gCfg.imagenDerrotado || "assets/img/grinch-derrotado.jpg",
          badge: "Nochebuena 2026",
          titulo: `¡Hola de nuevo${nombreParaSaludo()}!`,
          texto: gCfg.mensajeVictoriaRepetida.replace("{nombre}", nombreParaSaludo()),
          cta: "Continuar",
          pedirNombre: !nombreJugador
        });
      }
    }

    sincronizarEstadoRemoto();
  }

  iniciarNieve();
  iniciarExperienciaGrinch();
})();
