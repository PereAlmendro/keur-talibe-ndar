# Keur Talibé Ndar — Web Oficial (React + Vite + Tailwind)

Web bilingüe (**Español / Francés**) para la asociación sin ánimo de lucro **Keur Talibé Ndar** (Pikine, Saint-Louis, Senegal), diseñada para desplegarse con **Git + Vercel** y gestionarse visualmente con **Pages CMS** a **0 €/mes fijos**.

## Panel de Administración (Pages CMS — 0 €/mes)

El repositorio incluye [`.pages.yml`](.pages.yml) listo para usar con **[app.pagescms.org](https://app.pagescms.org/)**:

1. Entra en [app.pagescms.org](https://app.pagescms.org/) con tu cuenta de GitHub y selecciona este repositorio (`PereAlmendro/keur-talibe-ndar`).
2. Desde el panel visual podrás:
   - **Noticias / Novedades:** crear, editar o ocultar publicaciones bilingües (ES/FR) que aparecen automáticamente en `/novedades` y en la portada.
   - **Asociación, Banco y Enlaces:** editar el IBAN, titular, email, enlaces de Calendarios 2027, PDF de Estancias 2027 y URL de Donorbox (`src/content/organization.json`).
   - **Textos de la Web (ES / FR):** modificar los textos principales de las páginas (`src/content/translations/es.json` y `fr.json`).
   - **Media (`public/images/`):** subir o sustituir fotografías y logotipo.
3. **Invitar a más administradores (sin cuenta de GitHub):** en Pages CMS ve a **Collaborators → Invite collaborator** e introduce el correo electrónico de la persona.
4. Cada vez que alguien pulse **Guardar**, Pages CMS hace un commit automático y **Vercel redespliega la web en ~30 segundos**.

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

## Vista oculta de Donorbox (`/preview-donorbox`)

- La ruta `/preview-donorbox` **no está enlazada** desde el menú ni desde el pie de página y lleva `noindex, nofollow`.
- Muestra un simulador visual del formulario embebido (`<DonorboxEmbed />`) y del botón modal (`<DonorboxButton />`), además de un campo para probar una URL real de campaña.
- Cuando tengáis cuenta en Donorbox, puedes añadir la URL desde Pages CMS o mediante `VITE_DONORBOX_CAMPAIGN_URL` en Vercel.
