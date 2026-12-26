# Portafolio de Octavio Medina

Sitio personal hecho con [Astro 6](https://astro.build/), [Tailwind CSS 4](https://tailwindcss.com/) y TypeScript. Se genera como HTML estático, sin frameworks de JavaScript en el navegador.

Publicado en [octamedinadev.vercel.app](https://octamedinadev.vercel.app).

## Uso

Requiere Node.js 22.12 o superior y [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev       # servidor local en http://localhost:4321
pnpm check     # revisa los tipos
pnpm build     # genera el sitio en dist/
pnpm preview   # sirve dist/ para revisarlo
```

## Editar el contenido

Los textos que cambian seguido están en `src/data/`, separados de los componentes:

| Archivo | Contenido |
| --- | --- |
| `site.ts` | Nombre, email, redes, descripción para buscadores y formulario |
| `projects.ts` | Proyectos y filtros |
| `experience.ts` | Experiencia, formación y certificados |
| `stack.ts` | Tecnologías |

El CV es `public/OCTAVIO_MEDINA_CV.pdf`; para actualizarlo, reemplazá el archivo con el mismo nombre.

### Agregar un proyecto

1. Guardá la imagen en `src/assets/proyectos/`. Astro la convierte a WebP y ajusta el tamaño.
2. Importala en `src/data/projects.ts` y sumá una entrada a la lista.

Si no hay imagen, completá `modules` y la portada muestra el nombre y esa lista.

### Activar el formulario de contacto

Sin configurar, el formulario abre la app de correo del visitante con el mensaje escrito. Para recibir los mensajes directamente, creá un formulario en [Formspree](https://formspree.io/) y pegá su URL en `formEndpoint`, dentro de `src/data/site.ts`.

### Cambiar el diseño

Los colores de los temas claro y oscuro son variables al principio de `src/styles/global.css`.

Si cambia el dominio, actualizalo en `astro.config.mjs` y en `public/robots.txt`.
