export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  highlights: ProjectHighlight[];
  technologies: string[];
  github: string;
  demo: string;
  lastModified: string;
}

export const SITE_URL = "https://joao-urteaga-dev.vercel.app/";



export const projects: Project[] = [
  {
    id: 1,
    slug: "clinica-odontologica-full-stack",
    title: "Clínica Odontológica",
    shortDescription:
      "Plataforma clínica full-stack con Java 17, Spring Boot, React, TypeScript y Docker para gestión de citas y control de acceso RBAC.",
    description:
      "Plataforma web integral para la digitalización de procesos clínicos, centralizando la gestión de citas, roles del personal y administración de datos médicos en tiempo real.",
    challenge:
      "Reemplazar flujos de trabajo manuales con un ecosistema digital seguro que coordine de forma eficiente a administradores, recepcionistas y doctores, garantizando la inmutabilidad y privacidad de los datos sensibles.",
    solution:
      "Arquitectura full-stack desarrollando una API REST en Spring Boot (Java 17) acoplada a un dashboard interactivo en React (TypeScript/Vite). El sistema completo fue containerizado y expuesto a producción de forma segura utilizando Cloudflare Tunnels.",
    highlights: [
      {
        title: "Seguridad y RBAC Dinámico",
        description:
          "Implementación de Spring Security y JWT con encriptación BCrypt para un control de acceso granular. Incluye mutación segura de roles y estados desde un panel administrativo interactivo.",
      },
      {
        title: "Integridad y Reglas de Negocio",
        description:
          "Desarrollo de algoritmos para la validación de disponibilidad de turnos y aplicación de estrategias de 'Soft Delete' (Borrado Lógico) para mantener la trazabilidad histórica del sistema.",
      },
      {
        title: "Infraestructura & Despliegue Zero-Config",
        description:
          "Entorno 100% aislado con Docker Compose (Frontend, Backend, MySQL) expuesto a internet mediante túneles seguros, acompañado de documentación interactiva expuesta en Swagger UI.",
      },
    ],
    technologies: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
      "React",
      "TypeScript",
      "Vite",
      "Docker",
      "Cloudflare Tunnels",
      "Swagger",
    ],
    github: "https://github.com/Clinica-Odontologica/Clinica-odotologica-backend",
    demo: "",
    lastModified: "2026-12-30T08:30:00-05:00",
  },
  {
    id: 2,
    slug: "tuberias-peruanito",
    title: "Tuberías Peruanito (E-commerce & Dashboard Administrativo)",
    shortDescription:
      "E-commerce y dashboard administrativo en Java Spring Boot, React y MySQL containerizado con Docker para gestión de inventarios y cotizaciones.",
    description:
      "Plataforma administrativa para la gestión de inventarios y generación de cotizaciones de tuberías mediante una tienda online.",
    challenge:
      "Centralizar la gestión de productos, categorías y usuarios, permitiendo generar cotizaciones precisas de forma escalable y agnóstica al entorno.",
    solution:
      "Desarrollo de una aplicación web en Java con Spring Boot para el backend y el frontend con React (TS) + Vite, totalmente containerizada para garantizar consistencia entre desarrollo y producción.",
    highlights: [
      {
        title: "Arquitectura Containerizada",
        description:
          'Orquestación completa con Docker Compose, separando la aplicación y la base de datos MySQL en contenedores aislados para un despliegue "zero-config".',
      },
      {
        title: "Gestión de Cotizaciones",
        description:
          "Lógica de negocio robusta para la administración de catálogos y cálculo de cotizaciones, con persistencia transaccional en MySQL.",
      },
      {
        title: "Documentación Interactiva",
        description:
          "Integración de Swagger UI para exponer, documentar y probar los endpoints de la API en tiempo real.",
      },
    ],
    technologies: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
      "Docker",
      "Swagger",
      "React",
      "TypeScript",
      "Vite",
    ],
    github: "https://github.com/Project-Peruvian-Shop/tp-backend",
    demo: "https://tuberiasperuanito.com/",
    lastModified: "2026-12-30T08:30:00-05:00",
  },
  {
    id: 3,
    slug: "calculadora-horas-jornadas",
    title: "Calculadora de Horas y Pagos (PWA)",
    shortDescription:
      "Aplicación web progresiva en React, TypeScript y Tailwind CSS para el control de jornadas laborales, cálculo de pagos y exportación estilizada a Excel.",
    description:
      "Herramienta web instalable diseñada para registrar horarios de entrada y salida por semanas, calcular horas trabajadas y montos a cobrar en tiempo real, y generar reportes listos en formato Excel.",
    challenge:
      "Eliminar el cálculo manual de horas y evitar errores frecuentes de digitación en turnos AM/PM o pérdidas de información al cerrar el navegador, sin depender de un servidor ni comprometer la privacidad de los registros.",
    solution:
      "Desarrollo de una Single Page Application (SPA) y PWA con React, TypeScript y Tailwind CSS. Incorpora selectores horarios personalizados de 12 horas con validaciones preventivas, persistencia automática en localStorage y generación de hojas de cálculo con estilos mediante ExcelJS.",
    highlights: [
      {
        title: "Experiencia UX/UI y Validación Preventiva",
        description:
          "Selector de 12 horas a medida con bloqueo inteligente de cambio AM/PM hasta definir la hora y modal de verificación con cuenta regresiva previo a la exportación para evitar errores humanos.",
      },
      {
        title: "Generación de Reportes Excel en el Cliente",
        description:
          "Integración con ExcelJS y FileSaver para construir archivos .xlsx con encabezados estilizados, bordes, subtotales semanales y resumen final de cobro directamente desde el navegador.",
      },
      {
        title: "Arquitectura PWA y Persistencia Local",
        description:
          "Soporte de instalación nativa mediante la API beforeinstallprompt y sincronización automática con localStorage para conservar tarifas y registros sin necesidad de backend.",
      },
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "ExcelJS",
      "PWA",
      "LocalStorage",
    ],
    github: "https://github.com/JOAOTIX/Calculardor.pago",
    demo: "https://calculardora-pago.vercel.app/",
    lastModified: "2026-12-30T08:30:00-05:00",
  },
];

export const skills: Record<string, string[]> = {
  Lenguajes: [
    "Java (17, 21)",
    "SQL & PL/SQL",
    "JavaScript",
    "TypeScript",
    "HTML & CSS",
    "Python",
    "PHP",
  ],
  "Frameworks & Librerías": [
    "Spring Boot",
    "Spring Security",
    "React",
    "Next.js",
    "Angular",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
    "Bootstrap",
    "WordPress",
  ],
  "Bases de Datos": [
    "Oracle",
    "SQL Server",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "DynamoDB",
  ],
  Seguridad: ["JWT", "Encryption (AES, RSA)", "CORS & CSRF"],
  "DevOps, Cloud & Monitoreo": [
    "Docker",
    "AWS (EC2, S3, Lambda, API Gateway)",
    "Terraform",
    "Prometheus & Grafana",
    "Cloudflare",
    "Linux",
  ],
  "Patrones & Arquitectura": ["API REST", "Serverless", "MVC", "SOLID"],
  Herramientas: [
    "Git & GitHub",
    "IntelliJ IDEA",
    "Visual Studio Code",
    "DBeaver",
    "Postman",
    "Docker Compose",
    "Figma",
    "Jira",
  ],
};

export const experience = [
  {
    period: "2026 - Actualidad",
    title: "Asistente de Sistemas",
    company: "Movil Bus S.A.C.",
    description:
      "Brindo soporte técnico y funcional sobre sistemas corporativos, resolviendo incidencias de datos mediante consultas SQL/PL-SQL, administrando flujos de aprobación empresariales y monitoreando servidores de producción y QA con Prometheus y Grafana.",
  },
  {
    period: "2024 - 2025",
    title: "Junior Full Stack Developer",
    company: "Tuberias Peruanito S.A.C.",
    description:
      "Desarrollé e implementé un E-commerce con dashboard administrativo completo utilizando Java (Spring Boot) para el backend y React (TypeScript) + Vite para el frontend, gestionando catálogos, usuarios, categorías y generación de cotizaciones.",
  },
];

export const education = [
  {
    period: "2026 - Actualidad",
    title: "Ingeniería de Sistemas",
    institution: "Universidad Tecnológica del Perú (UTP)",
    description:
      "Formación universitaria enfocada en arquitectura de software, gestión de sistemas de información, bases de datos y optimización de procesos empresariales.",
  },
  {
    period: "2023 - 2025",
    title: "Técnico en Desarrollo de Software",
    institution: "SENATI",
    description:
      "Carrera técnica orientada al desarrollo de aplicaciones web y empresariales, programación orientada a objetos, diseño de bases de datos relacionales y despliegue de soluciones.",
  },
];

export const certificates = [
  {
    period: "2026",
    title: "AWS Fundamentals",
    company: "InGenio Learning",
    description:
      "Completé un curso de AWS Fundamentals (21 horas), adquiriendo conocimientos prácticos en arquitectura en la nube, servicios principales de AWS, despliegue y gestión de infraestructura.",
    link: "https://drive.google.com/file/d/1RwuneU19qOdsmWReGZ7oj7BZlKmuw1zT/view?usp=sharing",
  },
  {
    period: "2026",
    title: "Programación Back y Front End (Spring Boot / Angular)",
    company: "InGenio Learning",
    description:
      "Completé un curso de Programación Back y Front End (24 horas), desarrollando aplicaciones full-stack integrando APIs REST en Spring Boot con interfaces modernas en Angular.",
    link: "https://drive.google.com/file/d/1aqwXRlcEkSO9hLZ0jr2ozWvZU2-TiKcO/view?usp=drive_link",
  },
  {
    period: "2026",
    title: "Desarrollo Back-end (nivel básico)",
    company: "Ministerio de Trabajo y Promoción del Empleo",
    description:
      "Completé un curso intensivo sobre desarrollo backend con Node.js y Express.js, adquiriendo habilidades prácticas en la creación de APIs RESTful, seguridad con JWT y manejo de bases de datos relacionales.",
    link: "https://drive.google.com/file/d/1Yw_NpaLRtN3NXhOD3Q3tDS4PhEdPjJSj/view?usp=drive_link",
  },
  {
    period: "2025",
    title: "Programación con Java Standard",
    company: "Fundación Telefónica del Perú",
    description:
      "Completé un curso de Java Standard, adquiriendo conocimientos fundamentales en programación orientada a objetos, estructuras de datos y manejo de excepciones.",
    link: "https://drive.google.com/file/d/169nmWFgtKHefbiU97iBzNt_3RNFdlRRS/view?usp=drive_link",
  },
  {
    period: "2025",
    title: "Práctico de Frontend Developer",
    company: "Platzi",
    description:
      "Completé un curso sobre desarrollo frontend con HTML5, CSS3 y JavaScript, adquiriendo habilidades prácticas en la creación de interfaces de usuario dinámicas y responsivas.",
    link: "https://drive.google.com/file/d/1cnOi51bNP9YnMzvJRt9SmPoPUzg1GFea/view?usp=drive_link",
  },
  {
    period: "2025",
    title: "Frontend Developer",
    company: "Platzi",
    description:
      "Completé un curso completo sobre desarrollo frontend con HTML5, CSS3 y JavaScript, adquiriendo conocimientos fundamentales en la creación de interfaces de usuario, el UX & UI, el diseño responsivo y la accesibilidad.",
    link: "https://drive.google.com/file/d/1k_096wBkDt7NLhVBWnepk42xWpl2Ts1A/view?usp=drive_link",
  },
  {
    period: "2025",
    title: "Diseño web con HTML5 + CSS",
    company: "Fundación Telefónica del Perú",
    description:
      "Completé un curso de Diseño web con HTML5 y CSS, adquiriendo conocimientos fundamentales en la creación de páginas web estáticas y estilos visuales.",
    link: "https://drive.google.com/file/d/1WN2fvn0HjHC_2JBsVK0PG-kqilZkgOIj/view?usp=drive_link",
  },
  {
    period: "2024",
    title: "Java Foundations",
    company: "Oracle Academy",
    description:
      "Completé un curso de Java Foundations, adquiriendo conocimientos básicos en programación orientada a objetos y fundamentos de Java.",
    link: "https://drive.google.com/file/d/1oBNs1P_xAsa97PjMhYGzEorhAEIfDDh_/view?usp=drive_link",
  },
  {
    period: "2024",
    title: "Database Programming with SQL",
    company: "Oracle Academy",
    description:
      "Completé un curso de Database Programming with SQL, adquiriendo habilidades en la creación y gestión de bases de datos relacionales utilizando SQL.",
    link: "https://drive.google.com/file/d/1WDSzZ3gBG9va7IvMys33nA1gcawBidDH/view?usp=drive_link",
  },
];