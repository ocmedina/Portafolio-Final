export interface Entry {
  title: string;
  place: string;
  period: string;
  description?: string;
  points?: string[];
}

export const work: Entry[] = [
  {
    title: "Desarrollador Full Stack",
    place: "FrontStock",
    period: "2024 – hoy",
    description:
      "Sistema de gestión para pequeños y medianos comercios, desarrollado de punta a punta.",
    points: [
      "Usuarios con roles y permisos granulares.",
      "Control de inventario con avisos automáticos de stock mínimo.",
      "Reportes financieros y estadísticas en tiempo real.",
      "Cuentas corrientes y múltiples métodos de pago.",
    ],
  },
  {
    title: "Fundador y desarrollador",
    place: "Frontio Web Solutions",
    period: "2024 – hoy",
    description:
      "Mi emprendimiento de sitios y aplicaciones a medida para negocios y profesionales.",
    points: [
      "Más de 5 proyectos diseñados, desarrollados y publicados.",
      "Trato directo con clientes: requerimientos, entrega y mantenimiento.",
      "Mejoras de rendimiento con hasta un 40% menos de tiempo de carga.",
    ],
  },
];

export const education: Entry[] = [
  {
    title: "Tecnicatura en Programación",
    place: "UTN, Facultad Regional Mendoza",
    period: "2025 – 2027",
  },
  {
    title: "Arquitectura y Desarrollo de IA",
    place: "Formatec Mendoza",
    period: "2026",
  },
  {
    title: "Desarrollador Full Stack",
    place: "Instituto Tecnológico de Buenos Aires (ITBA)",
    period: "2024",
  },
];

export const certificates = [
  {
    name: "Desarrollo Web Full Stack",
    issuer: "ITBA",
    year: 2024,
    url: "https://view.pok.tech/c/106b7c55-8843-42f8-acb9-93943d01c48a",
  },
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    year: 2025,
    url: "https://freecodecamp.org/espanol/certification/octamedinadev/responsive-web-design",
  },
  {
    name: "Front End Development Libraries",
    issuer: "freeCodeCamp",
    year: 2025,
    url: "https://freecodecamp.org/certification/octamedinadev/front-end-development-libraries",
  },
  {
    name: "Data Visualization",
    issuer: "freeCodeCamp",
    year: 2025,
    url: "https://freecodecamp.org/certification/octamedinadev/data-visualization",
  },
  {
    name: "Marketing Digital",
    issuer: "Digital AdExpert",
    year: 2024,
    url: "https://learn.digitaladexpert.com/es/certificado/?course_id=398069&user_id=807280",
  },
];
