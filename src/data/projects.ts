export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  stack: readonly string[];
  links?: readonly ProjectLink[];
  highlight?: string;
  featured?: boolean;
}

const GITHUB_PROFILE = 'https://github.com/CarlosSandoval-03';
const HACKATHON_REPOSITORY =
  'https://github.com/dfadames/AI-safety-equipo-perdomo';

const sourceCode = (repository: string): ProjectLink => ({
  label: 'Código',
  href: `${GITHUB_PROFILE}/${repository}`,
});

export const projects: readonly Project[] = [
  {
    title: 'BetterCampus',
    category: 'Producto',
    description:
      'Plataforma web para crear horarios, consultar estadísticas académicas y explorar los programas curriculares de la Universidad Nacional de Colombia. Desarrollo su backend desde 2023.',
    stack: ['Python', 'Flask', 'API REST'],
    links: [
      { label: 'Sitio web', href: 'https://www.bettercampus.com.co' },
      {
        label: 'App de escritorio',
        href: 'https://github.com/Camilo-neck/BCDesktop',
      },
    ],
    highlight: '12k+ usuarios',
    featured: true,
  },
  {
    title: 'Recuperación de arquitectura con Sarch',
    category: 'Trabajo de grado',
    description:
      'Estrategia y prototipo en Python que recuperan, mediante análisis estático de los artefactos de un repositorio, un modelo de arquitectura en el lenguaje Sarch: componentes, conectores y despliegue. Lo desarrollé en el grupo de investigación ColSWE y lo evalué con cuatro sistemas de microservicios.',
    stack: ['Python', 'Análisis estático', 'Microservicios'],
    links: [
      {
        label: 'Documento',
        href: 'https://colswe.unal.edu.co/proyectos/tg/2026/tg_2026_csandovalc.pdf',
      },
    ],
    featured: true,
  },
  {
    title: 'Containment Does Not Compose',
    category: 'Hackatón',
    description:
      'Proyecto del AI Incident Response Sprint de Apart Research, hecho en un equipo de cuatro. Montamos un banco de pruebas donde cada agente de IA pasa su auditoría individual de contención, pero entre todos reconstruyen una credencial por un canal compartido. Un grafo de procedencia rastrea de qué contenedor salió cada fragmento.',
    stack: ['Python', 'Docker', 'Agentes LLM', 'Seguridad en IA'],
    links: [
      {
        label: 'Reporte',
        href: `${HACKATHON_REPOSITORY}/blob/main/paper/AI_Safety_Equipo_Perdomo_Paper.pdf`,
      },
      {
        label: 'Apart Research',
        href: 'https://apartresearch.com/sprints/projects/containment-does-not-compose-provenance-graphs-for-tracing-collective-escape-in-multiagent-systems-pm4n',
      },
      { label: 'Código', href: HACKATHON_REPOSITORY },
    ],
    highlight: 'Top 10% mundial',
    featured: true,
  },
  {
    title: 'Newspeak 1984',
    category: 'Código abierto',
    description:
      'Shmup vertical al estilo 1942 ambientado en 1984 de Orwell: el Partido te vigila, borra tus mejoras palabra por palabra y reescribe tu puntaje.',
    stack: ['TypeScript', 'p5.js'],
    links: [
      {
        label: 'Jugar',
        href: 'https://carlossandoval-03.github.io/Newspeak-1984/',
      },
      sourceCode('Newspeak-1984'),
    ],
  },
  {
    title: 'Thoth HTTP Server',
    category: 'Código abierto',
    description:
      'Servidor HTTP de juguete, escrito desde cero en C para Linux. Lo hice para entender cómo funciona un servidor web y la comunicación por sockets.',
    stack: ['C', 'Sockets', 'Linux'],
    links: [sourceCode('Thoth-HTTP-Server')],
  },
  {
    title: 'EsJS Custom Lexer',
    category: 'Código abierto',
    description:
      'Analizador léxico escrito a mano para EsJS, un dialecto de JavaScript con sintaxis en español. Usa un autómata finito determinista dirigido por tablas.',
    stack: ['C11', 'Compiladores', 'DFA'],
    links: [sourceCode('esjs-custom-lexer')],
  },
  {
    title: 'Fast Search',
    category: 'Código abierto',
    description:
      'Sistema de búsqueda eficiente escrito en C para sistemas operativos POSIX.',
    stack: ['C', 'POSIX'],
    links: [
      sourceCode('Fast-Search'),
      {
        label: 'Docker Hub',
        href: 'https://hub.docker.com/r/carlossandoval03/fast-search',
      },
    ],
  },
  {
    title: 'Arch Metamodel',
    category: 'Código abierto',
    description:
      'DSL sencillo para automatizar la dockerización de una arquitectura bien definida.',
    stack: ['Python', 'DSL', 'Docker'],
    links: [sourceCode('arch-metamodel')],
  },
];
