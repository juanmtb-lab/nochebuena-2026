# 🎄 Nochebuena 2026 — Web NFC Familiar

Web estática, *mobile-first* y ultrarrápida (HTML5, CSS3 y JavaScript vanilla) diseñada para abrirse automáticamente al acercar el móvil a un llavero NFC durante la cena de Nochebuena y conservar después los mejores recuerdos junto al álbum compartido de Google Fotos.

## 📁 Estructura del proyecto

```text
.
├── index.html          # Estructura semántica y visor lightbox nativo
├── styles.css          # Diseño mobile-first (verde pino, dorado y glassmorphism)
├── app.js              # Renderizado dinámico, modos, lightbox y nieve sutil
├── config.js           # ⭐ ÚNICO archivo que necesitas editar
├── .nojekyll           # Desactiva Jekyll para que GitHub Pages despliegue al instante
├── README.md           # Esta guía
└── assets/
    └── img/            # Foto de grupo oficial y 6-8 fotos destacadas
        ├── foto-grupo.svg
        └── momento-01.svg ... momento-06.svg
```

---

## 👀 Previsualizar ambos modos al instante

Puedes abrir `index.html` directamente en tu navegador (o con Live Server / `npx serve`) y probar ambos modos sin modificar `config.js`:

- **Modo cena (24 de diciembre):** `index.html?modo=cena`
- **Modo recuerdo (a partir del 25):** `index.html?modo=recuerdo`

---

## ⚙️ 1. Configurar `config.js` antes de la cena (24 de diciembre)

Abre `config.js` y actualiza:

1. **Enlace real de Google Fotos:**
   - Crea un álbum compartido en Google Fotos, activa la opción **"Colaborar"** (para que cualquiera con el enlace pueda añadir fotos) y copia el enlace corto (`https://photos.app.goo.gl/...`).
   - Pégalo en `album.urlGoogleFotos`:
     ```js
     album: {
       urlGoogleFotos: "https://photos.app.goo.gl/TU-ENLACE-REAL",
       ...
     }
     ```
2. **Menú y Banda Sonora (opcionales):**
   - Edita los platos en `menu.secciones` o desactiva la sección con `mostrar: false`.
   - Cambia `musica.urlPlaylist` por tu lista real de Spotify o YouTube Music (o desactívala con `mostrar: false`).
3. **Textos y dedicatoria:**
   - Ajusta `cabecera` y `pie.dedicatoria` a tu gusto.
4. Deja `modo: "cena"` para la noche del 24.

---

## ✨ 2. Pasar a `modo: "recuerdo"` el 25 de diciembre

Al día siguiente de la cena, actualiza la web en 2 minutos para que todos los que vuelvan a acercar su llavero NFC vean el recuerdo completo:

1. Guarda en `assets/img/` tu **foto de grupo oficial** (por ejemplo, `foto-grupo.jpg`) y tus **6 a 8 mejores fotos** (`momento-01.jpg`, `momento-02.jpg`, etc.).
   - *Consejo:* Redimensiónalas a ~1200–1600 px de ancho (JPG o WebP) para que sigan cargando en menos de 1 segundo en 4G/5G.
2. Abre `config.js` y cambia:
   ```js
   modo: "recuerdo",
   ```
3. Actualiza las rutas de `cabecera.fotoGrupo.src` y la lista `momentos.fotos` con los nombres de tus archivos reales y sus pies de foto.
4. Haz `git add .`, `git commit -m "Activar modo recuerdo"` y `git push`. En ~30 segundos la web se actualizará automáticamente en todos los llaveros NFC.

---

## 🚀 3. Publicar gratis en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo, `nochebuena-2026`) y súbelo desde esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Nochebuena 2026 - versión inicial"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/nochebuena-2026.git
   git push -u origin main
   ```
2. En GitHub, entra en **Settings** → **Pages** (en el menú izquierdo).
3. En **Build and deployment**:
   - **Source:** selecciona `Deploy from a branch`.
   - **Branch:** selecciona `main` y carpeta `/ (root)`.
   - Pulsa **Save**.
4. Espera 30–60 segundos y recarga la página: GitHub te mostrará tu URL pública, por ejemplo:
   `https://TU-USUARIO.github.io/nochebuena-2026/`

### 💡 Consejo para grabar los llaveros NFC
Graba esa URL final (`https://TU-USUARIO.github.io/nochebuena-2026/`) como registro de tipo **URL / URI** usando una app gratuita como **NFC Tools** (Android/iOS). Al estar alojada con HTTPS en GitHub Pages, se abrirá directamente al acercar cualquier móvil sin instalar nada.

---

## ⭐ 4. Activar la media real compartida de votaciones (Google Sheets gratis)

Cada plato del menú incluye puntuación del **1 al 5 ★** y una pestaña **🏆 Ranking** con los platos mejor valorados. Sin configurar nada funciona en local en cada móvil; para calcular la **media real entre los 12 móviles** (gratis y sin servidor):

1. Crea una Hoja de Cálculo en Google Sheets (ej. `Votaciones Nochebuena 2026`).
2. Entra en **Extensiones** → **Apps Script**.
3. Pega el contenido completo del archivo `google-apps-script/votaciones.gs` y pulsa **Guardar**.
4. Pulsa **Implementar** → **Nueva implementación**:
   - Tipo: **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
5. Copia la URL generada (`https://script.google.com/macros/s/.../exec`), pégala en `config.js` dentro de `menu.votaciones.urlApi` y haz `git push`.

A partir de ese momento, cada voto se registra en tu Google Sheet (sin duplicados por móvil: si alguien cambia su nota, se actualiza) y todos verán el **Ranking familiar en directo**.
