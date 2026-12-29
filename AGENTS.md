# AGENTS.md — Reglas del Proyecto Keur Talibé Ndar

Este archivo define las reglas obligatorias que cualquier agente o desarrollador debe seguir al modificar este repositorio.

---

## 1. Sincronización Obligatoria en Todos los Idiomas (ES / FR)

- La web es bilingüe (**Español `es`** y **Francés `fr`**).
- **Cualquier modificación** de textos, títulos, botones, navegación, rutas, encabezados, proyectos o noticias debe aplicarse **siempre en todos los idiomas (ES y FR)** de forma simultánea y coherente.
- Nunca modifiques solo español o solo francés salvo que el usuario lo pida explícitamente.

---

## 2. Todo Contenido Editable Debe Reflejarse en Pages CMS (`.pages.yml`)

- La gestión de contenido se realiza a través de **Pages CMS** (`https://app.pagescms.org/`) mediante [.pages.yml](.pages.yml).
- **Regla de oro:** Si añades, renombras o modificas un texto, enlace, imagen o sección visible en la web, asegúrate de que:
  1. Esté almacenado en los archivos de contenido (`src/content/page-*.json`, `src/content/organization.json` o `src/content/news/*.json`).
  2. Esté declarado y actualizado en `.pages.yml` para que sea editable desde el CMS.
- **Correspondencia 1 a 1:** Cada archivo JSON gestionado por `.pages.yml` debe tener exactamente las mismas claves definidas en `fields` de `.pages.yml`, para evitar que Pages CMS pierda o sobrescriba propiedades al guardar.
- **Estructura unificada por página (sin duplicar imágenes):**
  - Cada página o colección tiene **una única entrada bilingüe** con su(s) imagen(es) compartida(s) y los campos `*_es` / `*_fr` juntos en el mismo formulario.
  - Nunca dupliques campos de imagen por idioma.
  - Todas las imágenes editables se guardan en `public/images/` (configurado en `media` de `.pages.yml`).
- **Textos multipárrafo:** Los bloques de texto largo (como *Historia* o *Nuestra realidad*) deben ser **un único campo `type: text` por idioma**, renderizando saltos de línea y párrafos (`\n\n` + `whitespace-pre-line`). No dividir en `Párrafo 1`, `Párrafo 2`, etc.

---

## 3. Flujo de Trabajo con Git, Pages CMS y Vercel

- **Sincronización obligatoria con `origin/main` (Pages CMS):** El equipo puede editar contenido desde `app.pagescms.org` en cualquier momento (lo que genera commits directos en `main`).
  - Ejecuta `git pull --rebase origin main` **antes de editar archivos de contenido (`src/content/*`, `.pages.yml`)** y **siempre antes de hacer `git push`**.
  - Si surge un conflicto en `src/content/*.json`, conserva siempre los datos editados desde Pages CMS.
- **Precauciones de Pages CMS:**
  - En `.pages.yml`, entrecomilla siempre cualquier valor o `description` que contenga `: ` (dos puntos + espacio) para mantener sintaxis YAML válida.
  - En TypeScript, tipa como opcionales (`?`) los campos no obligatorios de los JSON del CMS, ya que Pages CMS omite las claves vacías al guardar.
- **Verificación obligatoria antes de subir:** Ejecuta siempre `npm run build` (`tsc -b && vite build`) y comprueba que termina con **0 errores** antes de hacer commit y push.
- **Identidad Git local:** Mantener configurada la identidad local del repositorio (`git config --local`) sin modificar la configuración global de Git del equipo.

---

## 4. Arquitectura y Costes

- **Objetivo de coste fijo: 0 €/mes** (React + Vite + Tailwind + GitHub + Vercel Hobby + Pages CMS Free + correo `keurtalibendar@gmail.com`).
- No añadir bases de datos, servidores de pago ni pasarelas externas sin aprobación explícita del usuario.
