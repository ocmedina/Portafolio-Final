import type { ImageMetadata } from "astro";
import bodega from "../assets/proyectos/bodega-mendocina.png";
import frontio from "../assets/proyectos/frontio.png";
import omTecnologia from "../assets/proyectos/om-tecnologia.png";
import tienduca from "../assets/proyectos/tienduca.png";
import todoList from "../assets/proyectos/todo-list.png";

export interface Project {
  title: string;
  kind: string;
  description: string;
  link: string;
  repo?: string;
  tech: string[];
  /** Sin imagen, la tarjeta muestra `modules` como portada tipográfica. */
  image?: ImageMetadata;
  /** Color de fondo de la portada; conviene que coincida con el de la imagen. */
  plate?: string;
  /** "contain" muestra la imagen entera; "cover" recorta los márgenes. */
  fit?: "contain" | "cover";
  modules?: string[];
}

export const projects: Project[] = [
  {
    title: "FrontStock",
    kind: "Sistema de gestión",
    description:
      "Ventas, inventario, clientes y proveedores en un solo lugar, pensado para comercios sin experiencia técnica. Emite tickets imprimibles, avisa cuando un producto llega al stock mínimo y separa permisos por usuario. Lo diseñé y desarrollé desde cero: arquitectura, base de datos e interfaz.",
    link: "https://app.frontstock.com.ar/",
    repo: "https://github.com/ocmedina/my-app",
    tech: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind"],
    modules: ["Ventas", "Inventario", "Clientes", "Proveedores", "Reportes"],
  },
  {
    title: "Tienduca",
    kind: "Catálogo digital",
    description:
      "Los emprendedores locales organizan sus productos por categoría y hablan directo con sus clientes, sin intermediarios.",
    image: tienduca,
    plate: "#ffffff",
    fit: "cover",
    link: "https://tienduca.com.ar/",
    repo: "https://github.com/ocmedina/Tienduca",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Swiper"],
  },
  {
    title: "Frontio Web Solutions",
    kind: "Mi emprendimiento",
    description:
      "El sitio de mi servicio de desarrollo web freelance, optimizado para SEO y accesibilidad.",
    image: frontio,
    plate: "#ffffff",
    fit: "cover",
    link: "https://frontio.com.ar/",
    repo: "https://github.com/ocmedina/Frontio---Web-Solutions",
    tech: ["React", "Vite", "TypeScript", "Tailwind", "Swiper"],
  },
  {
    title: "Bodega Mendocina",
    kind: "Landing page",
    description:
      "Página para una bodega boutique de Mendoza, con su historia, un carrusel de vinos y formulario de contacto.",
    image: bodega,
    plate: "#f2e7d0",
    fit: "contain",
    link: "https://bodeg-page.vercel.app/",
    repo: "https://github.com/ocmedina/bodeg-page",
    tech: ["React", "TypeScript", "Tailwind", "Framer Motion", "Swiper"],
  },
  {
    title: "OM Tecnología",
    kind: "Sitio y seguimiento",
    description:
      "Sitio de mi servicio técnico, con un panel propio para seguir el estado de cada equipo.",
    image: omTecnologia,
    plate: "#ffffff",
    fit: "contain",
    link: "https://om-tecnologia.netlify.app/",
    repo: "https://github.com/ocmedina/Page-OM-Tecnologia",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Todo List OM",
    kind: "Aplicación web",
    description:
      "Lista de tareas con filtros, categorías y modo oscuro. El estado se maneja con Zustand.",
    image: todoList,
    plate: "#ffffff",
    fit: "contain",
    link: "https://list-omdev.vercel.app/",
    repo: "https://github.com/ocmedina/TODO-LIST",
    tech: ["React", "Vite", "TypeScript", "Tailwind", "Zustand"],
  },
];

/** Tecnologías que aparecen como filtro. */
export const filters = ["React", "Next.js", "TypeScript", "Tailwind"];
