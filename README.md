# Keur Talibé Ndar — Web Oficial (React + Vite + Tailwind)

Web bilingüe (**Español / Francés**) para la asociación sin ánimo de lucro **Keur Talibé Ndar** (Pikine, Saint-Louis, Senegal), diseñada para desplegarse con **Git + Vercel** y gestionarse visualmente con **Pages CMS** a **0 €/mes fijos**.

## Panel de Administración (Pages CMS — 0 €/mes)

El repositorio incluye [`.pages.yml`](.pages.yml) listo para usar con **[app.pagescms.org](https://app.pagescms.org/)**:

1. Entra en [app.pagescms.org](https://app.pagescms.org/) con tu cuenta de GitHub y selecciona este repositorio (`PereAlmendro/keur-talibe-ndar`).
2. Desde el panel visual podrás:
   - **Noticias:** crear, editar o ocultar publicaciones bilingües (ES/FR) que aparecen automáticamente en `/noticias` y en la portada.
   - **Asociación, Logo, Banco y Enlaces:** editar el logotipo, IBAN, titular, email, enlaces de Calendarios 2027 y PDF de Estancias 2027 (`src/content/organization.json`).
   - **Páginas (Inicio, Quiénes Somos, Proyectos, Estancias, Colabora, Contacto):** cada página tiene su propio formulario bilingüe ES/FR con imágenes compartidas.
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
