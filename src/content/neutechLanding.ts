export const neutechLanding = {
  metadata: {
    title: "NEUTECH Perú | Seguridad, monitoreo y tecnología contra incendios",
    description:
      "Soluciones en seguridad contra incendios, videovigilancia, control de accesos, monitoreo remoto FireLink, mantenimiento y central de monitoreo.",
    keywords: [
      "NEUTECH Perú",
      "seguridad contra incendios",
      "monitoreo remoto",
      "FireLink",
      "detección de incendios",
      "CCTV",
      "control de accesos",
      "mantenimiento contra incendios",
      "central de monitoreo"
    ]
  },
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Soluciones", href: "#soluciones" },
    { label: "Servicios", href: "#servicios" },
    { label: "Central de Monitoreo", href: "#central-monitoreo" },
    { label: "Clientes", href: "#clientes" },
    { label: "Galería", href: "#galeria" },
    { label: "Contacto", href: "#contacto" }
  ],
  hero: {
    kicker: "INNOVANDO",
    title: "La seguridad y la industria con tecnología avanzada",
    displayTitle: ["LA SEGURIDAD", "Y LA INDUSTRIA CON", "TECNOLOGÍA AVANZADA"],
    subtitle:
      "Soluciones en seguridad contra incendios, videovigilancia, control de accesos y sistemas de monitoreo remoto.",
    supportText: "Confía en nuestra experiencia para proteger lo que más importa.",
    backgrounds: [
      "/assets/neutech/hero-monitoring-center.png",
      "/assets/neutech/hero-fire-safety.png",
      "/assets/neutech/hero-industrial-safety.jpeg"
    ],
    ctas: {
      primary: { label: "Ver soluciones", href: "#soluciones" },
      whatsapp: { label: "Contactar por WhatsApp" },
      brochure: {
        label: "Nuestro brochure",
        href: "https://firelink-resources-5487979f.s3.us-east-1.amazonaws.com/PublicResources/brochure_neutech_2025.pdf"
      }
    },
    socialLabels: ["Facebook", "Instagram", "Twitter", "Youtube"]
  },
  summaryCards: [
    {
      icon: "shield",
      title: "Nuestras soluciones",
      description:
        "Implementamos tecnologías avanzadas de seguridad como sistemas contra incendios, videovigilancia y control de accesos para proteger instalaciones y equipos críticos.",
      href: "#soluciones"
    },
    {
      icon: "tool",
      title: "Nuestros servicios",
      description:
        "Brindamos consultoría, diseño, capacitación, instalación y mantenimiento de sistemas de seguridad, asegurando su correcto funcionamiento y soporte técnico especializado.",
      href: "#servicios"
    },
    {
      icon: "monitoring",
      title: "Nuestra central de monitoreo",
      description:
        "Supervisamos los sistemas de seguridad en tiempo real para detectar incidentes, emitir alertas y brindar respuesta rápida mediante nuestro sistema FireLink.",
      href: "#central-monitoreo"
    }
  ],
  about: {
    eyebrow: "Sobre nosotros",
    title: "Profesionales certificados, innovación aplicada y soporte nacional",
    image: "/assets/neutech/about-team.jpg",
    body: [
      "Somos NEUTECH PERÚ S.A.C., una empresa conformada por un equipo de profesionales con amplia experiencia en proyectos a nivel nacional.",
      "Contamos con un área específica de desarrollo e innovación que brinda valor agregado en cada proyecto.",
      "El conocimiento, la tecnología y nuestros profesionales expertos y certificados brindan la confianza de que los proyectos y servicios serán ejecutados con altos estándares."
    ],
    mission: [
      "Brindar a nuestros clientes herramientas únicas e innovadoras para mejorar la gestión y operación de sus sistemas.",
      "Proponer metodologías más eficientes y romper paradigmas de metodologías antiguas.",
      "Brindar acompañamiento tecnológico para que la gestión sea sostenible en el tiempo."
    ],
    vision:
      "Ser una empresa referente en innovación, mantenimiento predictivo, industria 4.0 y consultoría en seguridad contra incendios en el mercado peruano.",
    differentials: [
      "Equipo certificado en sistemas contra incendios para todo tipo de industria.",
      "Área interna de desarrollo e innovación para adaptar soluciones a cada operación.",
      "Soporte técnico presencial y remoto con foco en continuidad operativa.",
      "Experiencia en proyectos industriales y comerciales a nivel nacional."
    ],
    metrics: [
      // TODO: reemplazar por métricas reales confirmadas por NEUTECH.
      { value: "0+", label: "Años de experiencia", detail: "Personal certificado" },
      // TODO: reemplazar por métricas reales confirmadas por NEUTECH.
      { value: "0+", label: "Proyectos completados", detail: "Proyectos a nivel nacional" },
      // TODO: reemplazar por métricas reales confirmadas por NEUTECH.
      { value: "0+", label: "Grandes empresas", detail: "Confían en nosotros" }
    ]
  },
  solutions: [
    {
      image: "/assets/neutech/solution-firelink-dashboard.png",
      title: "Software y aplicación de monitoreo remoto FireLink",
      description:
        "Plataforma web y aplicación para supervisar sistemas contra incendios, eventos críticos y operación de paneles conectados.",
      bullets: ["Plataforma web", "Comunicador IP", "Aplicativo de monitoreo", "Eventos en tiempo real"],
      href: "#contacto"
    },
    {
      image: "/assets/neutech/solution-fire-alarm.jpeg",
      title: "Detección y alarma de incendio",
      description:
        "Diseño, suministro, instalación y soporte de sistemas certificados para detección temprana y alerta de emergencia.",
      bullets: ["Sensores puntuales", "Detección especial", "Aspiración de humo", "Audio evacuación y voceo"],
      href: "#contacto"
    },
    {
      image: "/assets/neutech/solution-sprinklers.png",
      title: "Rociadores y mangueras contra incendios",
      description:
        "Sistemas de agua contra incendios para protección de infraestructura, procesos industriales y equipos críticos.",
      bullets: ["Rociadores", "Gabinetes y mangueras", "Bombas contra incendios", "Pruebas y mantenimiento"],
      href: "#contacto"
    },
    {
      image: "/assets/neutech/solution-clean-agents.webp",
      title: "Sistema de agentes limpios",
      description:
        "Soluciones de supresión para ambientes sensibles donde se requiere proteger continuidad, equipos y activos tecnológicos.",
      bullets: ["Cuartos técnicos", "Data centers", "Supresión limpia", "Protección de activos críticos"],
      href: "#contacto"
    },
    {
      image: "/assets/neutech/solution-cctv.png",
      title: "Sistema CCTV",
      description:
        "Videovigilancia para supervisión operativa y seguridad, integrable con centros de control y protocolos internos.",
      bullets: ["Cámaras IP", "Grabación y analítica", "Control visual remoto", "Integración operativa"],
      href: "#contacto"
    },
    {
      image: "/assets/neutech/solution-access-control.jpeg",
      title: "Control de accesos y alarmas de intrusión / robo",
      description:
        "Sistemas de control y alarma para proteger instalaciones, zonas restringidas y operaciones sensibles.",
      bullets: ["Control de accesos", "Alarmas de intrusión", "Gestión de usuarios", "Alertas de seguridad"],
      href: "#contacto"
    },
    {
      image: "/assets/neutech/solution-environmental-monitoring.jpeg",
      title: "Monitoreo ambiental de cuartos técnicos",
      description:
        "Supervisión de variables ambientales para anticipar riesgos en salas críticas, tableros, equipos y ambientes técnicos.",
      bullets: ["Temperatura", "Humedad", "Aniegos", "Alertas preventivas"],
      href: "#contacto"
    }
  ],
  services: [
    {
      image: "/assets/neutech/service-consulting.jpg",
      title: "Consultoría, diseño y supervisión",
      description: "Ingeniería, criterios técnicos y supervisión especializada para proyectos de seguridad y protección."
    },
    {
      image: "/assets/neutech/service-projects.jpg",
      title: "Ejecución de proyectos",
      description: "Implementación de soluciones integrales con coordinación técnica, instalación y puesta en marcha."
    },
    {
      image: "/assets/neutech/service-preventive-maintenance.jpeg",
      title: "Mantenimiento preventivo",
      description: "Rutinas planificadas para conservar operativos los sistemas y reducir riesgos de indisponibilidad."
    },
    {
      image: "/assets/neutech/service-corrective-maintenance.jpeg",
      title: "Mantenimiento correctivo",
      description: "Atención de fallas, diagnóstico técnico y recuperación de sistemas críticos."
    },
    {
      image: "/assets/neutech/service-predictive-analytics.png",
      title: "Mantenimiento predictivo y analítica",
      description: "Análisis de eventos, reportes y tendencias para anticipar fallas y optimizar mantenimiento."
    },
    {
      image: "/assets/neutech/service-training-center.svg",
      title: "Centro de capacitación",
      description: "Capacitaciones para uso práctico, manejo de equipos y operación de sistemas instalados."
    }
  ],
  monitoring: {
    title: "Central de Monitoreo FireLink",
    subtitle:
      "Recepción de alarmas, supervisiones, fallas y eventos críticos del panel con acompañamiento técnico para cada operación.",
    image: "/assets/neutech/monitoring-central.png",
    description:
      "Con el soporte de nuestro equipo y la recepción de eventos en tiempo real, es como contar con un especialista dentro de su organización para reducir y optimizar la gestión de sus sistemas.",
    eventGroups: [
      {
        title: "Alarmas",
        description:
          "Señales de sensores de humo, sensores de calor y estaciones manuales de alarma para identificar el motivo del evento."
      },
      {
        title: "Supervisiones",
        description:
          "Eventos de válvulas, detectores de flujo, aniegos o bombas contra incendios para validar condiciones operativas."
      },
      {
        title: "Fallas",
        description:
          "Sensores perdidos, módulos en problema, circuitos abiertos o dispositivos sin cabezal para ubicar el origen del evento."
      },
      {
        title: "Eventos críticos del panel",
        description:
          "Fallas a tierra, salida NAC, baterías o 220VAC que podrían afectar la continuidad del panel de control."
      }
    ],
    capabilities: [
      "Soporte técnico presencial y remoto",
      "Acompañamiento tecnológico",
      "Reportes y notificaciones",
      "Soporte 24/7 y 8/5",
      "Adaptabilidad del software según la operación del cliente",
      "Análisis para mantenimientos correctivos, predictivos y sostenibles"
    ],
    diagnostics: [
      "Diagnóstico de sensores y dispositivos",
      "Detección de fallas en cableado",
      "Revisión de panel y baterías",
      "Verificación de operación y uso del sistema"
    ],
    stats: [
      { value: "24/7", label: "Soporte disponible" },
      { value: "8/5", label: "Planes operativos" },
      { value: "Tiempo real", label: "Recepción de eventos" }
    ]
  },
  clients: [
    { name: "Aceros Arequipa", logo: "/assets/neutech/logos/clients/aceros-arequipa.png" },
    { name: "Alicorp", logo: "/assets/neutech/logos/clients/alicorp.png" },
    { name: "Arca Continental", logo: "/assets/neutech/logos/clients/arca-continental.png" },
    { name: "Clínica San Pablo", logo: "/assets/neutech/logos/clients/clinica-san-pablo.png" },
    { name: "Dspace", logo: "/assets/neutech/logos/clients/dspace.png" },
    { name: "Rimac Seguros", logo: "/assets/neutech/logos/clients/rimac-seguros.png" },
    { name: "Tisur", logo: "/assets/neutech/logos/clients/tisur.webp" },
    { name: "Parque Arauco", logo: "/assets/neutech/logos/clients/parque-arauco.png" },
    { name: "Molitalia", logo: "/assets/neutech/logos/clients/molitalia.png" },
    { name: "UCAL", logo: "/assets/neutech/logos/clients/ucal.png" },
    { name: "Celima", logo: "/assets/neutech/logos/clients/celima.png" },
    { name: "Certus", logo: "/assets/neutech/logos/clients/certus.png" },
    { name: "Universidad Ricardo Palma", logo: "/assets/neutech/logos/clients/ricardo-palma.png" },
    { name: "Repsol", logo: "/assets/neutech/logos/clients/repsol.png" }
  ],
  brands: [
    { name: "FireLink", logo: "/assets/neutech/logo-neutech.png" },
    { name: "NEUTECH Desarrollo", logo: "/assets/neutech/logos/clients/header-logo-colores.png" }
  ],
  gallery: {
    tabs: [
      {
        label: "Central de monitoreo",
        items: [
          {
            title: "Supervisión de eventos FireLink",
            image: "/assets/neutech/gallery/gallery-monitoring-01.png",
            type: "image"
          },
          {
            title: "Centro de control conectado",
            image: "/assets/neutech/monitoring-central.png",
            type: "image"
          }
        ]
      },
      {
        label: "Mantenimiento",
        items: [
          {
            title: "Mantenimiento en campo",
            image: "/assets/neutech/gallery/gallery-maintenance-01.png",
            type: "image"
          },
          {
            title: "Diagnóstico técnico",
            image: "/assets/neutech/service-preventive-maintenance.jpeg",
            type: "image"
          }
        ]
      },
      {
        label: "Capacitaciones",
        items: [
          {
            title: "Capacitación técnica",
            image: "/assets/neutech/gallery/gallery-training-01.svg",
            type: "image"
          }
        ]
      },
      {
        label: "Ferias",
        items: [
          {
            title: "Presentación de soluciones",
            image: "/assets/neutech/gallery/gallery-fair-01.png",
            type: "image"
          }
        ]
      },
      {
        label: "Videos",
        items: []
      }
    ]
  },
  contact: {
    title: "Contáctanos",
    description:
      "Contáctanos si tienes alguna consulta o deseas solicitar nuestros servicios. Te responderemos a la brevedad posible.",
    address: "Dirección pendiente de confirmación",
    phones: ["+51 901 081 980"],
    emails: ["Correo corporativo pendiente"],
    whatsappNumber: "51901081980",
    defaultMessage:
      "Hola NEUTECH, deseo información sobre soluciones de seguridad, monitoreo y sistemas contra incendios.",
    fields: ["Nombre", "Empresa", "Celular", "Correo corporativo", "Mensaje"]
  },
  socialLinks: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "Youtube", href: "#" }
  ]
} as const;

export type NeutechLandingContent = typeof neutechLanding;
