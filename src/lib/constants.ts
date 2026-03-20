
import {
  BookCopy,
  Users,
  Building,
  Clock,
  Mail,
  Gavel,
  HelpCircle,
  BookOpen,
  Library,
  Book,
  Calendar,
  Globe,
  Database,
  FileSearch,
  Wand2,
  Lightbulb,
  Video,
  BookHeart,
  FileText,
  GraduationCap,
  Sparkles,
  BookMarked,
  CheckCircle,
} from "lucide-react";

export const NAV_LINKS = [
  { href: "/acerca-de", label: "Sobre Nosotros" },
  { href: "/horarios", label: "Horarios" },
  { href: "/servicios", label: "Servicios" },
  { href: "/politicas", label: "Políticas" },
  { href: "/contacto", label: "Contacto" },
  { href: "/preguntas-frecuentes", label: "Preguntas Frecuentes" },
];

export const NAV_MENU_LINKS = {
  services: [
    {
      title: "Referencia/Asesoría",
      href: "/referencia-y-asesoria",
      icon: Users,
      description: "Obtén ayuda de nuestros expertos.",
    },
    {
      title: "Préstamo de Cubículos de Estudio",
      href: "/cubiculos",
      icon: BookCopy,
      description: "Reserva un espacio para estudiar o para trabajo en grupo.",
    },
    {
      title: "Préstamo Interbibliotecario",
      href: "/prestamo-interbibliotecario",
      icon: Building,
      description: "Solicita materiales de otras bibliotecas.",
    },
    {
      title: "Cursos y Capacitación",
      href: "/cursos",
      icon: BookOpen,
      description: "Fortalece tus habilidades informacionales.",
    },
  ],
  resources: [
    {
      title: "Catálogo en Línea",
      href: "https://catalogo.uacj.mx/",
      icon: Library,
      description:
        "Busca en el catálogo de todas las bibliotecas de la UACJ.",
    },
    {
      title: "Bases de Datos",
      href: "https://www.uacj.mx/bibliotecas/BIVIR/base_datos.html",
      icon: Database,
      description: "Accede a colecciones de revistas y libros electrónicos.",
    },
    {
      title: "Repositorio",
      href: "/repositorio",
      icon: FileSearch,
      description:
        "Consulta tesis, artículos y producción científica de la UACJ.",
    },
    {
      title: "Recursos de Acceso Abierto",
      href: "/acceso-abierto",
      icon: Globe,
      description: "Explora contenido académico y científico de libre acceso.",
    },
    {
      title: "Herramientas de Inteligencia Artificial",
      href: "/recursos-ia",
      icon: Wand2,
      description: "Utiliza herramientas de IA para potenciar tu investigación.",
    },
    {
        title: "Guías y Tutoriales",
        href: "/tutoriales",
        icon: Video,
        description: "Aprende a tu propio ritmo con nuestras guías y videos.",
    }
  ],
  spaces: [
    {
      title: "Nuestras Bibliotecas",
      href: "/nuestras-bibliotecas",
      icon: Building,
      description:
        "Encuentra la ubicación, horarios y contacto de todas nuestras sedes.",
    },
    {
        title: "Makerspaces",
        href: "/espacios-creativos",
        icon: Lightbulb,
        description: "Espacios creativos para dar vida a tus ideas. ¡Próximamente!",
    }
  ],
  community: [
    {
      title: "Eventos",
      href: "/eventos",
      icon: Calendar,
      description: "No te pierdas nuestros próximos eventos y talleres.",
    },
    {
      title: "Políticas y Reglamentos",
      href: "/politicas",
      icon: Gavel,
      description:
        "Conoce las normativas que rigen el uso de nuestros servicios y recursos.",
    },
    {
      title: "Preguntas Frecuentes",
      href: "/preguntas-frecuentes",
      icon: HelpCircle,
      description:
        "Encuentra respuestas a las preguntas más comunes sobre la biblioteca.",
    },
    {
      title: "Sobre Nosotros",
      href: "/acerca-de",
      icon: Building,
      description: "Conoce la misión y visión de las bibliotecas de la UACJ.",
    },
    {
      title: "Contacto",
      href: "/contacto",
      icon: Mail,
      description: "Encuentra la información para contactarnos.",
    },
  ],
};

export const FOOTER_LINKS = {
  about: [
    { label: "Bienvenida", href: "https://www.uacj.mx/bibliotecas/Paginas/default.aspx" },
    { label: "Misión/Visión", href: "/acerca-de" },
    { label: "Nuestro equipo", href: "/acerca-de" },
    { label: "Políticas y Reglamentos", href: "/politicas" },
    { label: "Modelo Educativo Visión 2040", href: "https://www.uacj.mx/conoce-la-uacj/Documents/Modelo-Educativo-UACJ-Vision-2040.pdf" },
  ],
  interest: [],
  media: [],
};

export const INNOVATION_SERVICES = [
  {
    id: "digital-archives",
    title: "Archivos Digitales",
    description:
      "Explore nuestra vasta colección de documentos históricos, manuscritos y contenido multimedia digitalizados.",
    icon: "Archive", // lucide-react icon name
    image: {
      id: "1",
      hint: "archive library",
    },
  },
  {
    id: "research-data",
    title: "Gestión de Datos de Investigación",
    description:
      "Servicios para ayudarle a gestionar, compartir y preservar sus datos de investigación de forma eficaz y segura.",
    icon: "Database",
    image: {
      id: "2",
      hint: "data server",
    },
  },
  {
    id: "scholarly-comm",
    title: "Comunicación Académica",
    description:
      "Apoyo para la publicación de acceso abierto, los derechos de autor y la presentación de su trabajo académico.",
    icon: "BookCopy",
    image: {
      id: "3",
      hint: "bookshelf communication",
    },
  },
  {
    id: "tech-workshops",
    title: "Alfabetización Informacional",
    description:
      "Cursos y talleres temáticos para fortalecer tus habilidades informacionales.",
    icon: "Presentation",
    image: {
      id: "4",
      hint: "workshop presentation",
    },
    courses: [
      {
        id: "course-1",
        title: "Servicios y Recursos Bibliográficos",
        description:
          "Este curso ofrece una introducción integral a los servicios que brinda una biblioteca, así como a los distintos tipos de recursos bibliográficos disponibles. Se abordan temas como la clasificación de materiales, el acceso a colecciones físicas y digitales, el préstamo interbibliotecario, y el papel del personal bibliotecario en la orientación al usuario. El objetivo es que los participantes comprendan cómo aprovechar eficientemente los recursos informativos para sus necesidades académicas o profesionales.",
      },
      {
        id: "course-2",
        title: "Curso Estrategias de Búsqueda en Internet",
        description:
          "Este curso está diseñado para mejorar las habilidades de búsqueda de información en la web. Se exploran técnicas avanzadas de uso de motores de búsqueda, operadores booleanos, evaluación de fuentes, y estrategias para encontrar contenido confiable y relevante. Los participantes aprenderán a formular preguntas efectivas, identificar sitios especializados y utilizar herramientas digitales para optimizar sus búsquedas.",
      },
      {
        id: "course-3",
        title: "Biblioteca Virtual y Uso de Bases de Datos",
        description:
          "En este curso se capacita a los usuarios en el uso de la biblioteca virtual institucional y en el acceso a bases de datos académicas. Se enseña cómo navegar por el portal bibliotecario, consultar revistas electrónicas, libros digitales y recursos especializados. Además, se explican los criterios para seleccionar bases de datos adecuadas según el área de estudio, y se realizan ejercicios prácticos de búsqueda y recuperación de información científica.",
      },
      {
        id: "course-4",
        title: "Gestores de Referencia",
        description:
          "Este curso introduce a los participantes en el uso de gestores de referencia como Zotero, Mendeley. Se enseña cómo organizar bibliografía, insertar citas en trabajos académicos, generar listas de referencias en distintos estilos (APA, MLA, Chicago, etc.), y colaborar en proyectos de investigación. El curso busca fomentar buenas prácticas en la gestión de información y facilitar el proceso de escritura académica.",
      },
    ],
    pastCourses: [
      {
        id: "past-course-1",
        title: "Introducción a la Inteligencia Artificial en la Investigación",
        category: "Inteligencia Artificial",
        description: "Grabación del taller donde se exploraron herramientas de IA para la búsqueda bibliográfica, el análisis de datos y la redacción académica.",
        objective: "Capacitar a los participantes en el uso de herramientas de IA para optimizar sus flujos de trabajo de investigación.",
        modality: "En línea (Video grabado)",
        speaker: "Dr. Carlos Rodríguez",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      },
      {
        id: "past-course-2",
        title: "Taller sobre Derechos de Autor y Plagio Académico",
        category: "Integridad Académica",
        description: "En esta sesión se abordaron los conceptos clave sobre derechos de autor, cómo evitar el plagio y las mejores prácticas para citar correctamente.",
        objective: "Concienciar sobre la importancia de la integridad académica y el uso ético de la información.",
        modality: "En línea (Video grabado)",
        speaker: "Mtra. Ana García",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      },
      {
        id: "past-course-3",
        title: "Cómo usar el Catálogo en Línea (OPAC)",
        category: "Herramientas de Búsqueda",
        description: "Un recorrido práctico por nuestro catálogo en línea para encontrar libros, tesis y otros materiales físicos de manera rápida y eficiente.",
        objective: "Dominar las funciones de búsqueda básica y avanzada, reserva de materiales y gestión de la cuenta de usuario en el OPAC.",
        modality: "En línea (Video grabado)",
        speaker: "Lic. Juan Pérez",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      },
      {
        id: "past-course-4",
        title: "Búsqueda Efectiva en Bases de Datos Académicas",
        category: "Herramientas de Búsqueda",
        description: "Descubre cómo realizar búsquedas efectivas en bases de datos como Scopus, Web of Science y EBSCOhost para encontrar artículos de alto impacto.",
        objective: "Aprender a utilizar operadores de búsqueda, filtros y herramientas de análisis para refinar los resultados y obtener la información más relevante.",
        modality: "En línea (Video grabado)",
        speaker: "Dra. Isabel López",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      },
      {
        id: "past-course-5",
        title: "Guía Práctica de Citación en Formato APA 7ª ed.",
        category: "Integridad Académica",
        description: "Aprende a citar correctamente tus fuentes y a elaborar tu lista de referencias siguiendo las normas del estilo APA, séptima edición.",
        objective: "Evitar el plagio y dar el crédito adecuado a los autores mediante el dominio de las reglas de citación y referenciación más comunes.",
        modality: "En línea (Video grabado)",
        speaker: "Mtro. Iván Ortega Aranda",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      }
    ]
  },
  {
    id: "specialized-consultation",
    title: "Servicios de Consulta y Referencia Especializada",
    description:
      "Atención personalizada, búsquedas especializadas, gestión de alertas y más para apoyar tu éxito académico y de investigación.",
    icon: "Search",
    image: {
      id: "7",
      hint: "research help",
    },
  },
  {
    id: "digital-resources",
    title: "Acceso a Recursos Digitales",
    description:
      "Acceda a nuestra biblioteca virtual, bases de datos, periódicos digitales y más, desde cualquier lugar con acceso remoto.",
    icon: "Globe",
    image: {
      id: "8",
      hint: "digital world",
    },
  },
];

export const FAQ_DATA = [
  {
    question: "¿Qué es el préstamo interno?",
    answer:
      "Consiste en el uso de libros, revistas, tesis, materiales audiovisuales y otros recursos dentro de las instalaciones de la biblioteca, sin límite de recursos ni tiempo. Este servicio está diseñado para consultas rápidas, trabajos en sala de lectura o estudio grupal, y garantiza la disponibilidad inmediata del material para todos los usuarios. Podrás acceder al material sin límite de uso ni de tiempo.",
  },
  {
    question: "¿En qué consiste el préstamo externo?",
    answer:
      "Permite a estudiantes, docentes e investigadores retirar hasta 10 materiales bibliográficos por un periodo de 15 días, con la oportunidad de renovar el préstamo un periodo más. Los materiales que no pueden ser retirados son las colecciones especiales, colecciones de consulta, publicaciones periódicas y tesis de colección general.",
  },
  {
    question: "¿Qué sucede si me retraso en la devolución de un material?",
    answer:
      "El retraso en la devolución de los materiales genera una multa de $3.00 (tres pesos 00/100 M.N.) por cada día y unidad de recurso informativo en préstamo externo. Este cobro se realiza en el mostrador de Circulación de cualquier biblioteca.",
  },
  {
    question: "¿Qué hago en caso de pérdida o daño del material?",
    answer:
      "Se hará el cobro de $324.00 (trescientos veinticuatro pesos 00/100 M.N.) a razón de proceso técnico y la multa generada hasta ese momento, asimismo se tendrá que reponer el libro de la misma edición o en su defecto, una más reciente. Este proceso se realiza en el mostrador de Circulación de cualquier biblioteca.",
  },
  {
    question: "¿Cómo funciona el préstamo interbibliotecario?",
    answer:
      "A través de convenios con otras instituciones, puedes solicitar materiales que no se encuentran en el acervo de la UACJ. Debes ingresar al sitio web de BIVIR-UACJ, ir a la sección de Préstamo Interbibliotecario y llenar el formulario. Las cuotas son de $25.00 M.N. para la zona fronteriza y $175.00 M.N. para el interior del país. Para los campus de Nuevo Casas Grandes y Cuauhtémoc no hay costo.",
  },
  {
    question: "¿Puedo renovar mis préstamos en línea?",
    answer:
      "Sí, puedes renovar el préstamo de materiales desde el Catálogo Público (OPAC) en línea. Solamente se puede hacer una renovación por 15 días, y aplican restricciones por colección.",
  },
];

export const CONSULTATION_SERVICES = [
  {
    title: "Atención Personalizada",
    description:
      "Resuelve dudas específicas, obtén guía en el uso de recursos y recibe apoyo en tiempo real a través de sala, correo, chat o videollamada.",
    icon: "UserCheck",
  },
  {
    title: "Orientación en Catálogo (OPAC) y Bases de Datos",
    description:
      "Capacitación y asistencia para navegar el catálogo, localizar materiales y utilizar bases de datos académicas de manera efectiva.",
    icon: "BookOpenCheck",
  },
  {
    title: "Búsqueda Especializada de Información",
    description:
      "Apoyo de personal bibliotecario para realizar búsquedas temáticas y personalizadas para tus trabajos, tesis y proyectos.",
    icon: "FileSearch",
  },
  {
    title: "Gestión de Alertas Bibliográficas",
    description:
      "Recibe notificaciones periódicas sobre nuevos materiales y publicaciones relevantes en tus áreas de interés.",
    icon: "BellRing",
  },
  {
    title: "Recuperación de Información",
    description:
      "Servicio avanzado para localizar, seleccionar y entregar recursos informativos relevantes y confiables para tus necesidades específicas.",
    icon: "DatabaseZap",
  },
];

export const DIGITAL_RESOURCES = [
  {
    title: "Biblioteca Virtual",
    description:
      "Portal central para acceder a libros electrónicos, revistas científicas y bases de datos académicas de editoriales reconocidas.",
    icon: "Library",
  },
  {
    title: "Bases de Datos de Acceso Abierto (Open Access)",
    description:
      "Accede a contenido académico, científico y técnico de manera gratuita y sin restricciones, promoviendo la equidad en el conocimiento.",
    icon: "Unlock",
  },
  {
    title: "Periódicos Digitales",
    description:
      "Mantente informado con acceso a publicaciones como El Diario y Reforma, fundamentales para trabajos académicos y de actualidad.",
    icon: "Newspaper",
  },
  {
    title: "Guías Temáticas y Tutoriales",
    description:
      "Materiales de apoyo como guías, videotutoriales y manuales para facilitar el aprendizaje autónomo y el uso de recursos digitales.",
    icon: "BookMarked",
  },
  {
    title: "VPN o Acceso Remoto",
    description:
      "Consulta bases de datos y recursos restringidos desde cualquier lugar con tu cuenta institucional a través de VPN.",
    icon: "Router",
  },
];

export const ADDITIONAL_SERVICES = [
  {
    title: "Fotocopiado",
    description:
      "Permite la reproducción parcial de materiales del acervo no disponibles para préstamo externo. Regulado por la ley de derechos de autor. Costo: $0.50 por página (solo efectivo).",
    icon: "Copy",
  },
  {
    title: "Impresiones",
    description:
      "Imprime documentos académicos en blanco y negro. Disponible en Circulación. Costo: $1.00 por página.",
    icon: "Printer",
  },
  {
    title: "Préstamo de Cubículos",
    description:
      "Cubículos para trabajo colaborativo (mínimo 3 personas). Préstamo por 2 horas, renovable si no hay demanda. Se gestiona en Circulación.",
    icon: "Users",
  },
  {
    title: "Préstamo de Computadoras",
    description:
      "Equipos con Windows, Office 365 e internet para consulta de recursos digitales y actividades académicas.",
    icon: "Laptop",
  },
];

export const ADMINISTRATIVE_SERVICES = [
  {
    title: "Devolución",
    description:
      "Entrega oportuna de materiales en cualquier biblioteca (excepto préstamo interbibliotecario) para mantener la disponibilidad del acervo.",
    icon: "Undo2",
  },
  {
    title: "Pago de Multas",
    description:
      "Sanción de $3.00 por día/unidad por retraso. El pago es requisito para seguir usando el servicio de préstamo.",
    icon: "BadgeDollarSign",
  },
  {
    title: "Constancia de No Adeudo",
    description:
      "Documento oficial que certifica que no tienes adeudos. Requerido para trámites escolares. Se solicita en servicios al usuario y está lista en 24-48 horas hábiles.",
    icon: "FileCheck",
  },
];

export const EVALUATION_AND_IMPROVEMENT = [
  {
    title: "Encuestas de Satisfacción",
    description:
      "Se aplican constantemente para mejorar la calidad de los servicios. También hay un buzón de sugerencias y encuestas mensuales.",
    icon: "Star",
  },
  {
    title: "Indicadores de Uso",
    description:
      "Se recopilan datos cuantitativos para evaluar el rendimiento, justificar presupuestos y planificar el desarrollo de colecciones y servicios.",
    icon: "TrendingUp",
  },
];

export const LIBRARY_BRANCHES = [
  {
    name: "Biblioteca Central Carlos Montemayor (BCCM) – Campus ICSA",
    description:
      "Ubicada en el Instituto de Ciencias Sociales y Administración (ICSA), su colección general apoya los programas académicos de la universidad y está abierta al público interesado.",
    head: "Mtro. Israel Venteño Jaramillo",
    imageId: "25",
    email: "bce@uacj.mx",
    phone: "+52 (656) 688-2100 ext. 3976",
    circulation: "+52 (656) 688-2100 ext. 3779",
    reference: "+52 (656) 688-2100 ext. 3679",
    periodicals: "+52 (656) 688-2100 ext. 3776",
    address:
      "Av. Heroico Colegio Militar 3775, Zona Chamizal, C.P. 32310, Cd. Juárez, Chih.",
    hours:
      "Lunes a viernes de 7:00 a.m. a 9:00 p.m. y sábados de 10:00 a.m. a 5:00 p.m.",
  },
  {
    name: "Biblioteca de Ciencias Biomédicas (BIO) – Campus ICB",
    description:
      "Ubicada en el Instituto de Ciencias Biomédicas (ICB), cuenta con una colección especializada en áreas como biología, deportes, enfermería, y medicina, y más.",
    head: "Ing. Verónica Flores Olvera",
    imageId: "26",
    email: "bio@uacj.mx",
    phone: "+52 (656) 688-1890 ext. 1890",
    circulation: "+52 (656) 688-1890 ext. 1691",
    periodicals: "+52 (656) 688-1890 ext. 1792",
    reference: "+52 (656) 688-1890 ext. 1993",
    address: "Av. Estocolmo s/n, Zona PRONAF, C.P. 32310, Cd. Juárez, Chih.",
    hours:
      "Lunes a viernes de 7:00 a.m. a 9:00 p.m. y sábados de 10:00 a.m. a 5:00 p.m.",
  },
  {
    name: "Biblioteca Otto Campbell (BOC) – Campus IIT/IADA",
    description:
      "Ubicada en los Institutos de Ingeniería y Tecnología (IIT) y Arquitectura, Diseño y Arte (IADA), con una colección especializada en estas áreas.",
    head: "Mtra. Juana Martínez Martínez",
    imageId: "27",
    email: "boc@uacj.mx",
    phone: "+52 (656) 688-4875 ext. 4778",
    circulation: "+52 (656) 688-4875 ext. 4675",
    reference: "+52 (656) 688-4875 ext. 4678",
    periodicals: "+52 (656) 688-4875 ext. 4677",
    address: "Av. del Charro No. 610, C.P. 32310, Cd. Juárez, Chih.",
    hours:
      "Lunes a viernes de 7:00 a.m. a 9:00 p.m. y sábados de 10:00 a.m. a 5:00 p.m.",
  },
  {
    name: "Biblioteca Ciudad Universitaria (BCC) - Campus Ciudad Universitaria",
    description:
      "Atiende al campus de Ciudad Universitaria con materiales enfocados en ciencias sociales, administración, arquitectura, diseño, arte, ingeniería y áreas biomédicas.",
    head: "Lic. Javier Antemate Hernández",
    imageId: "28",
    email: "biblio.cu@uacj.mx",
    phone: "+52 (656) 688-2100 ext. 6741",
    circulation: "+52 (656) 688-2100 ext. 6901",
    reference: "+52 (656) 688-2100 ext. 6901",
    address: "Av. Del Desierto 18100 y Blvd. Fundadores, Cd. Juárez, Chih.",
    hours: "Lunes a viernes de 8:00 a.m. a 8:00 p.m.",
  },
  {
    name: "Biblioteca Cuauhtémoc (BCU) - Campus Cuauhtémoc",
    description:
      "Apoya las actividades académicas del Campus Cuauhtémoc con recursos en Ciencias Sociales, Ciencias Biomédicas, Ingeniería y Arte.",
    head: "Lic. Mónica Janeth González Leal",
    imageId: "29",
    email: "bcu@uacj.mx",
    phone: "+52 (625) 128-1700, ext. 1820",
    address:
      "Km 3.5 Carretera Anáhuac - Cuauhtémoc, Ejido Anáhuac, Municipio de Cuauhtémoc, Chih.",
    hours: "Lunes a viernes de 7:00 a.m. a 9:00 p.m.",
  },
  {
    name: "Biblioteca Nuevo Casas Grandes (BCG) - Campus Nuevo Casas Grandes",
    description:
      "Ofrece servicios a la Extensión de Nuevo Casas Grandes con recursos en Ciencias Sociales y Administración, Ciencias Biomédicas e Ingeniería.",
    head: "Nidia Matilde Orduño Valenzuela",
    imageId: "30",
    email: "bcg@uacj.mx",
    phone: "+52 (636) 692-9800, ext. 9760",
    circulation: "+52 (636) 692-9800, ext. 9660",
    address:
      "Av. Universidad #3003, Sección Hidalgo, C.P. 31803, Nuevo Casas Grandes, Chih.",
    hours: "Lunes a viernes de 7:00 a.m. a 9:00 p.m.",
  },
  {
    name: "Biblioteca del Hospital General (BHG)",
    description:
      "Atiende principalmente a estudiantes de la UACJ en residencia, internado y prácticas profesionales, con un acervo en Ciencias Biomédicas.",
    head: "Mtro. Mario Flores Olvera",
    imageId: "31",
    email: "mflores@uacj.mx",
    phone: "+52 (656) 688 38 70 ó 71 ext. 2397",
    address:
      "P. T. de la República entre Calle Fdo. Montes de Oca y Efrén Ornelas, C.P. 32200, Cd. Juárez, Chih.",
    hours: "Lunes a viernes de 8:00 a.m. a 3:00 p.m.",
  },
  {
    name: "Biblioteca del Hospital Infantil de Especialidades (BHI)",
    description:
      "Ofrece servicios a la comunidad médica y al público en general, con una colección especializada en medicina pediátrica y una amplia colección infantil.",
    head: "Lic. Felipe Luna",
    imageId: "32",
    email: "felipe.luna@uacj.mx",
    phone: "+52 (656) 688-4879",
    address:
      "Ave. Vicente Guerrero y Arizona S/N, Col. Los Parques, C.P. 32450, Cd. Juárez, Chih.",
    hours: "Lunes a viernes de 8:00 a.m. a 3:00 p.m.",
  },
  {
    name: "Biblioteca del Hospital de la Mujer (BHM)",
    description:
      "Brinda acceso a recursos especializados en ginecología, obstetricia y áreas afines, tanto para personal médico como para pacientes y sus familias.",
    head: "Dra. Laura Ponce",
    imageId: "33",
    email: "laura.ponce@uacj.mx",
    phone: "+52 (656) 611-5589",
    address:
      "Paseo Triunfo de la República 3530, Partido Romero, 32330 Cd Juárez, Chih.",
    hours: "Lunes a viernes de 8:00 a.m. a 3:00 p.m.",
  },
  {
    name: "Colecciones Especiales – Biblioteca Central",
    description:
      "Preserva el conocimiento para la investigación, con un servicio dedicado a investigadores, docentes y tesistas de la UACJ.",
    head: "Mtro. José Arturo Vargas Reyes",
    imageId: "34",
    email: "cesinfo@uacj.mx",
    phone: "+52 (656) 688-3870 Ext. 3475",
    address: "Planta alta de la Biblioteca Central Carlos Montemayor",
    hours: "Lunes a viernes de 9:00 a.m. a 4:00 p.m.",
  },
];

export const EXTERNAL_LIBRARIES = [
    { id: "unam", name: "Universidad Nacional Autónoma de México (UNAM)" },
    { id: "uanl", name: "Universidad Autónoma de Nuevo León (UANL)" },
    { id: "udg", name: "Universidad de Guadalajara (UDG)" },
    { id: "ipn", name: "Instituto Politécnico Nacional (IPN)" },
    { id: "colmex", name: "El Colegio de México (COLMEX)" },
];


export const ADMINISTRATIVE_CONTACTS = [
  {
    role: "Subdirección de Servicios Bibliotecarios",
    name: "Dra. Patricia Martínez Gutiérrez",
    email: "pamartin@uacj.mx",
  },
  {
    role: "Jefatura de Servicios Bibliotecarios",
    name: "Mtro. Daniel Cruz Bautista",
    email: "dcruz@uacj.mx",
  },
  {
    role: "Jefatura de Gestión y Desarrollo de Acervos",
    name: "Mtra. Brenda Rocha Saucedo",
    email: "brenda.rocha@uacj.mx",
  },
  {
    role: "Jefatura de Inteligencia Informacional",
    name: "Mtro. Iván Ortega Aranda",
    email: "iortega@uacj.mx",
  },
  {
    role: "Jefatura de Área Administrativa",
    name: "Lic. Eduardo Hernández Juárez",
    email: "ehernand@uacj.mx",
  },
  {
    role: "Responsable de Área de Desarrollo de Habilidades Informacionales y Vinculación Bibliotecaria",
    name: "Lic. Fabiola Quirarte Damas",
    email: "fabiola.quirarte@uacj.mx",
    },
];

export const TEAM_MEMBERS = [
  {
    name: "Dra. Patricia Martínez Gutiérrez",
    role: "Subdirectora de Servicios Bibliotecarios",
    bio: "Lidera la visión estratégica y la mejora continua de todas las bibliotecas de la UACJ.",
    imageId: "19",
  },
  {
    name: "Mtro. Daniel Cruz Bautista",
    role: "Jefe de Servicios Bibliotecarios",
    bio: "Coordina la operación diaria y los servicios al público en todas las sedes.",
    imageId: "20",
  },
  {
    name: "Mtra. Brenda Rocha Saucedo",
    role: "Jefa de Gestión de Acervos",
    bio: "Responsable de la selección, adquisición y catalogación de nuestros recursos.",
    imageId: "21",
  },
  {
    name: "Mtro. Iván Ortega Aranda",
    role: "Jefe de Inteligencia Informacional",
    bio: "Impulsa la adopción de nuevas tecnologías y la alfabetización digital.",
    imageId: "22",
  },
  {
    name: "Lic. Eduardo Hernández Juárez",
    role: "Jefe de Área Administrativa",
    bio: "Asegura que los recursos y la infraestructura estén siempre disponibles para la comunidad.",
    imageId: "23",
  },
  {
    name: "Lic. Fabiola Quirarte Damas",
    role: "Responsable de Vinculación",
    bio: "Fomenta la colaboración y el desarrollo de habilidades informacionales.",
    imageId: "24",
  },
];

export const EVENTS_DATA = [
  {
    id: "evento-1",
    title: "Taller de Búsqueda de Información Avanzada",
    date: new Date(2025, 10, 20, 10, 0),
    description: "Aprende a utilizar operadores booleanos y filtros avanzados en bases de datos académicas para encontrar exactamente lo que necesitas para tu investigación.",
    location: "Biblioteca Central, Sala de Cómputo",
    isFeatured: true,
    imageId: "36"
  },
  {
    id: "evento-2",
    title: "Club de Lectura: 'Cien años de soledad'",
    date: new Date(2025, 10, 25, 17, 0),
    description: "Únete a nuestro club de lectura para discutir la obra maestra de Gabriel García Márquez. Una tarde de café, literatura y buena compañía.",
    location: "Auditorio de la Biblioteca Otto Campbell",
    isFeatured: false,
    imageId: "37"
  },
  {
    id: "evento-3",
    title: "Presentación del libro: 'La historia del futuro'",
    date: new Date(2025, 11, 5, 18, 0),
    description: "El Dr. Carlos Sánchez presenta su nuevo libro sobre las implicaciones de la inteligencia artificial en la sociedad. Sesión de preguntas y firma de libros al final.",
    location: "Auditorio ICSA",
    isFeatured: true,
    imageId: "38"
  },
  {
    id: "evento-4",
    title: "Introducción a la Gestión de Referencias con Zotero",
    date: new Date(2025, 11, 12, 11, 0),
    description: "Facilita tu proceso de investigación aprendiendo a usar Zotero para organizar tus fuentes y generar citas y bibliografías automáticamente.",
    location: "En línea (vía Teams)",
    isFeatured: false,
    imageId: "39"
  },
  {
    id: "evento-5",
    title: "Charla: El Impacto del Acceso Abierto en la Ciencia",
    date: new Date(2024, 8, 15, 16, 0),
    description: "Una mesa redonda con investigadores de la UACJ sobre la importancia y los desafíos del movimiento de Acceso Abierto en la difusión del conocimiento.",
    location: "Biblioteca de Ciencias Biomédicas",
    isFeatured: false,
    imageId: "40"
  },
  {
    id: "evento-6",
    title: "Cine-debate: 'Her'",
    date: new Date(2024, 7, 22, 18, 0),
    description: "Proyección de la película 'Her' de Spike Jonze, seguida de un debate sobre la relación entre humanos y tecnología, moderado por la Dra. Isabel López.",
    location: "Sala Audiovisual, IADA",
    isFeatured: false,
    imageId: "41"
  }
];

export const SCHOLARSHIP_VACANCIES = [
    {
      library: "Biblioteca Central (BCCM)",
      vacancies: [
        { id: "bccm-1", title: "Asistente de Circulación y Atención al Usuario (Matutino)" },
        { id: "bccm-2", title: "Asistente de Circulación y Atención al Usuario (Vespertino)" },
        { id: "bccm-3", title: "Apoyo en el Área de Procesos Técnicos" },
      ],
    },
    {
      library: "Biblioteca de Biomédicas (BIO)",
      vacancies: [
        { id: "bio-1", title: "Asistente de Referencia y Bases de Datos" },
        { id: "bio-2", title: "Apoyo en Hemeroteca y Publicaciones Periódicas" },
      ],
    },
    {
      library: "Biblioteca Otto Campbell (BOC)",
      vacancies: [
        { id: "boc-1", title: "Asistente para el Área de Multimedia y Cómputo" },
      ],
    },
];

export const THEMATIC_GUIDES = [
  {
    id: "guia-tesis",
    title: "Guía para la Elaboración de Tesis",
    icon: GraduationCap,
    description:
      "Un recurso completo que te acompaña desde la elección del tema hasta la defensa final, con consejos sobre estructura, metodología y redacción.",
    href: "/guias/tesis",
    category: "Investigación",
  },
  {
    id: "guia-articulo",
    title: "Cómo Publicar un Artículo Científico",
    icon: FileText,
    description:
      "Aprende el proceso de publicación académica, desde la selección de la revista y la preparación del manuscrito hasta la revisión por pares.",
    href: "/guias/publicar-articulo",
    category: "Publicación",
  },
  {
    id: "guia-fuentes",
    title: "Fuentes de Información Confiables",
    icon: CheckCircle,
    description:
      "Domina los criterios para evaluar la calidad y fiabilidad de las fuentes de información y aprende a diferenciar entre fuentes primarias, secundarias y terciarias.",
    href: "/guias/fuentes-confiables",
    category: "Investigación",
  },
  {
    id: "guia-gestores",
    title: "Guía de Gestores de Referencias",
    icon: BookMarked,
    description:
      "Compara y aprende a usar herramientas como Zotero, Mendeley y EndNote para organizar tu bibliografía y citar automáticamente en tus trabajos.",
    href: "/guias/gestores-referencias",
    category: "Herramientas",
  },
  {
    id: "guia-plagio",
    title: "Guía de Integridad Académica",
    icon: Gavel,
    description:
      "Entiende qué es el plagio, cómo evitarlo y la importancia de citar correctamente para mantener la honestidad académica en todos tus proyectos.",
    href: "/guias/integridad-academica",
    category: "Investigación",
  },
];

    