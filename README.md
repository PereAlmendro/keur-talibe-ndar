# Keur Talibé Ndar — Web Oficial (React + Vite + Tailwind)

Web bilingüe (**Español / Francés**) para la asociación sin ánimo de lucro **Keur Talibé Ndar** (Pikine, Saint-Louis, Senegal), diseñada para desplegarse con **Git + Vercel** a **0 €/mes fijos**.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

## Personalización rápida

1. **Datos de la asociación y cuenta bancaria:** edita [src/config/organization.ts](src/config/organization.ts) (IBAN, titular, entidad, email, enlaces de Instagram y Calendarios 2027).
2. **Imágenes y logotipo:** sustituye los archivos temporales en `public/images/` manteniendo los mismos nombres:
   - `logo.svg`
   - `hero-saint-louis.jpg`
   - `education-community.jpg`
   - `health-care.jpg`
   - `stays-culture.jpg`
3. **Textos (ES / FR):** todos los textos están centralizados en [src/i18n/translations.ts](src/i18n/translations.ts).

## Vista oculta de Donorbox (`/preview-donorbox`)

- La ruta `/preview-donorbox` **no está enlazada** desde el menú ni desde el pie de página y lleva `noindex, nofollow`.
- Muestra un simulador visual del formulario embebido (`<DonorboxEmbed />`) y del botón modal (`<DonorboxButton />`), además de un campo para probar una URL real de campaña.
- Cuando tengáis cuenta en Donorbox, bastará con añadir `VITE_DONORBOX_CAMPAIGN_URL` en las variables de entorno de Vercel.

## Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. En [vercel.com](https://vercel.com), importa el repositorio (Vercel detectará **Vite** automáticamente).
3. `vercel.json` ya incluye las reglas de reescritura para React Router.
4. *(Opcional)* Configura las variables de `.env.example` en **Project Settings → Environment Variables**.
