export interface Project {
  id: number;
  title: string;
  description: string;
  images?: string[];
  imageCaptions?: string[];
  technologies?: string[];
  github?: string;
  link?: string;
  date: string;
  level: number;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Querys a partir de sentencias SQL.",
    description:
      "Script para generación de SELECT a partir de DELETEs y UPDATEs en bases de datos Oracle, SQL Server y MySQL.",
    // images: ["./Icon.svg"],
    technologies: ["Python"],
    github:
      "https://github.com/Angel-Diaz-H/Generate-SELECT-from-DELETEs-UPDATEs/blob/Version-in-work/Generate-selects-v5.py",
    date: "2025-08-19",
    level: 2,
  },
  {
    id: 2,
    title: "Objectos a partir de sentencias SQL.",
    description:
      "Script para extracción de objectos en bases de datos Oracle y SQL Server.",
    // images: ["./Icon.svg"],
    technologies: ["Python"],
    github:
      "https://github.com/Angel-Diaz-H/automate-get-from-joins/blob/main/get-from-joins.py",
    date: "2025-06-19",
    level: 2,
  },
  {
    id: 3,
    title: "Sistema integral para negocios de oficina.",
    description:
      "Punto de venta para gestionar inventario, ventas, clientes y proveedores. Incluye gestión de impresoras, imágenes y documentos a las necesidades del negocio.",
    images: [
      "./projects/sipm-1.webp",
      "./projects/sipm-2.webp",
      "./projects/sipm-3.webp",
      "./projects/sipm-4.webp",
      "./projects/sipm-5.webp",
      "./projects/sipm-6.webp",
      "./projects/sipm-7.webp",
      "./projects/sipm-8.webp",
      "./projects/sipm-9.webp",
    ],
    imageCaptions: [
      "Pantalla principal de venta.",
      "Sección de gestión de productos.",
      "Página de inicio de ventas.",
      "Gestión de impresoras con cliente .NET.",
      "Visualización y exportación de reportes de ventas.",
      "Sección de historial de ventas.",
      "Servidor físico Ubuntu Server ejecutando contenedores Docker.",
      "Arquitectura del sistema .",
      "Generación de tickets.",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      ".NET",
      "Docker",
      "PostgreSQL",
      "Ubuntu Server",
    ],
    date: "2025-12-30",
    level: 1,
    featured: true,
  },
  {
    id: 4,
    title: "Portal para gestión de incidencias de nóminas.",
    description:
      "Portal con autentificación de usuarios para gestión de incidencias para empresa de nóminas.",
    images: ["./projects/incidencias-1.webp"],
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "Tailwind",
    ],
    date: "2025-11-1",
    level: 1,
  },
  {
    id: 5,
    title: "Sitio web de restaurante de comida saludable.",
    description:
      "Sitio web para restaurante de comida saludable con registro de usuarios y solicitar pedidos.",
    images: [
      "./projects/restaurante-1.webp",
      "./projects/restaurante-2.webp",
      "./projects/restaurante-3.webp",
      "./projects/restaurante-4.webp",
      "./projects/restaurante-5.webp",
      "./projects/restaurante-6.webp",
      "./projects/restaurante-7.webp",
      "./projects/restaurante-8.webp",
      "./projects/restaurante-9.webp",
      "./projects/restaurante-10.webp",
    ],
    technologies: ["Bootstrap", "C#"],
    date: "2025-11-6",
    level: 1,
    github: "https://github.com/Angel-Diaz-H/U_S7_Programacion_Distribuida_PIA",
  },
  {
    id: 6,
    title: "Sitio web imitación de Pollo Loco.",
    description: "Sitio web imitando el estilo de Pollo Loco.",
    images: [
      "./projects/pollo-1.webp",
      "./projects/pollo-2.webp",
      "./projects/pollo-3.webp",
    ],
    technologies: ["Bootstrap"],
    date: "2025-10-22",
    level: 2,
    github:
      "https://github.com/Angel-Diaz-H/U_S7_Programacion_Distribuida_Evidencias",
  },
  {
    id: 7,
    title: "Gifs app.",
    description: "Aplicación para visualizar y buscar gifs.",
    images: [
      "./projects/gifs-1.webp",
      "./projects/gifs-2.webp",
      "./projects/gifs-3.webp",
      "./projects/gifs-4.webp",
      "./projects/gifs-5.webp",
    ],
    technologies: ["TypeScript"],
    date: "2026-01-10",
    github:
      "https://github.com/Angel-Diaz-H/DevTalles-React-de-cero-a-experto-Edicion-2025/tree/main/03-gifs-app",
    level: 2,
    link: "https://my-gifs-app-react.netlify.app/",
  },
  {
    id: 13,
    title: "To Do App.",
    description:
      "Aplicación para gestionar tareas pendientes con almacenamiento local.",
    technologies: ["JavaScript"],
    images: [
      "./projects/todo-1.webp",
      "./projects/todo-2.webp",
      "./projects/todo-3.webp",
      "./projects/todo-4.webp",
      "./projects/todo-5.webp",
    ],
    date: "2025-09-30",
    level: 2,
    github:
      "https://github.com/Angel-Diaz-H/DevTalles-JavaScript-Moderno-Guia-para-dominar-el-lenguaje/tree/main/05-todo-app",
    link: "https://my-todo-app-js-course.netlify.app/",
  },

  {
    id: 8,
    title: "Blackjack.",
    description:
      "Juego de Blackjack aplicando conceptos de JavaScript moderno.",
    images: [
      "./projects/blackjack-1.webp",
      "./projects/blackjack-2.webp",
      "./projects/blackjack-3.webp",
    ],
    technologies: ["JavaScript"],
    date: "2025-09-20",
    github:
      "https://github.com/Angel-Diaz-H/DevTalles-JavaScript-Moderno-Guia-para-dominar-el-lenguaje/tree/main/04-blackjack-vite",
    level: 2,
    link: "https://shimmering-begonia-83478a.netlify.app/",
  },
  {
    id: 9,
    title: "Calendario 2026.",
    description: "Visualización de calendario 2026.",
    images: ["./projects/calendar.webp"],
    technologies: ["React"],
    date: "2026-02-02",
    github: "https://github.com/Angel-Diaz-H/calendar-2026",
    level: 2,
  },
  {
    id: 10,
    title: "Herramientas para monografías.",
    description:
      "Herramientas para retocar monografías incluye su optimización de peso.",
    // images: ["./Icon.svg"],
    technologies: ["Python"],
    date: "2026-01-13",
    github: "https://github.com/Angel-Diaz-H/tools-pdf-monographs",
    level: 2,
  },
  {
    id: 11,
    title: "Whatsapp en terminal.",
    description:
      "Ejecutar Whatsapp en terminal para gestionar perfil de negocio.",
    // images: ["./Icon.svg"],
    technologies: ["Node.js"],
    date: "2025-01-14",
    level: 2,
  },
  {
    id: 12,
    title: "POS de taller mecánico.",
    description:
      "Sistema de punto de venta y gestión de clientes en taller mecánico con terminal.",
    // images: ["./Icon.svg"],
    technologies: ["Python"],
    date: "2023-11-12",
    level: 2,
    github:
      "https://github.com/Angel-Diaz-H/U_S3_Programacion_Python/blob/main/PIA.py",
  },
  {
    id: 13,
    title: "Aplicación móvil para trámites de facultad",
    description:
      "Aplicación móvil para alumnos de facultad FACPYA para solicitar trámites.",
    technologies: ["C#", "Docker", "SQL Server", "Ionic"],
    date: "2026-05-12",
    level: 1,
    github: "https://github.com/Angel-Diaz-H/U_S8_Programacion_Moviles",
    images: [
      "./projects/appmovil-1.webp",
      "./projects/appmovil-2.webp",
      "./projects/appmovil-3.webp",
      "./projects/appmovil-4.webp",
      "./projects/appmovil-5.webp",
    ],
  },
  {
    id: 14,
    title: "Separador de audio con IA",
    description: "Script para separar audio utilizando Demucs de Meta.",
    technologies: ["Python"],
    date: "2026-06-02",
    level: 2,
    github: "https://github.com/Angel-Diaz-H/U_S8_Programacion_Moviles",
    images: ["./projects/music-ia-1.webp"],
  },
  {
    id: 15,
    title: "Teslo shop",
    description:
      "Tienda en línea de productos de Teslo con panel de administración y autenticación de usuarios.",
    technologies: [
      "React",
      "Typescript",
      "Docker",
      "PostgreSQL",
      "Tailwind",
      "Nest.js",
    ],
    date: "2026-06-18",
    level: 1,
    github:
      "https://github.com/Angel-Diaz-H/DevTalles-React-de-cero-a-experto-Edicion-2025/tree/main/07-teslo-shop",
    images: [
      "./projects/teslo-1.webp",
      "./projects/teslo-2.webp",
      "./projects/teslo-3.webp",
      "./projects/teslo-4.webp",
      "./projects/teslo-5.webp",
      "./projects/teslo-6.webp",
      "./projects/teslo-7.webp",
    ],
    link: "https://r-teslo-shop.netlify.app/#/",
  },
  {
    id: 16,
    title: "Heroes app",
    description: "Aplicación para visualizar información de superhéroes.",
    technologies: ["React", "Typescript", "Tailwind"],
    date: "2026-06-18",
    level: 1,
    github:
      "https://github.com/Angel-Diaz-H/DevTalles-React-de-cero-a-experto-Edicion-2025/tree/main/07-teslo-shop",
    images: [
      "./projects/heroes-1.webp",
      "./projects/heroes-2.webp",
      "./projects/heroes-3.webp",
      "./projects/heroes-4.webp",
    ],
    link: "https://r-heroes-app.netlify.app/#/",
  },
];
