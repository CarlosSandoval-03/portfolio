export interface Role {
  title: string;
  company: string;
  start: string;
  end: string | null;
  summary: string;
  highlights: readonly string[];
  tags: readonly string[];
}

export const employment: readonly Role[] = [
  {
    title: 'Associate Quality Designer',
    company: 'Electronic Arts',
    start: '2025-11',
    end: null,
    summary:
      'Pruebo las funciones en vivo de Skate y reporto el estado de calidad que respalda cada lanzamiento.',
    highlights: [
      'Diseño y ejecuto los planes de prueba funcionales y de regresión de las funciones en vivo de Skate, en ciclos ágiles con los equipos de diseño, ingeniería y producción.',
      'Escribo los casos de prueba a partir de las especificaciones y los mantengo trazables a los requisitos. En las revisiones de especificación ayudo a definir los criterios de aceptación.',
      'Evalúo riesgos y vacíos de cobertura en cada build y reporto el estado de calidad que respalda las decisiones de lanzamiento.',
      'Llevo cada defecto de principio a fin: lo reproduzco, lo documento y lo priorizo, trabajo la corrección con los desarrolladores y la valido antes de aprobar.',
    ],
    tags: ['Pruebas funcionales', 'Regresión', 'Trazabilidad', 'Agile'],
  },
  {
    title: 'Quality Analyst II',
    company: 'Electronic Arts',
    start: '2025-08',
    end: '2025-11',
    summary:
      'Hice pruebas manuales y exploratorias sobre requisitos funcionales y no funcionales.',
    highlights: [
      'Ejecuté pruebas manuales y exploratorias para verificar requisitos funcionales y no funcionales.',
      'Diseñé y ajusté casos y planes de prueba a medida que cambiaban las especificaciones técnicas y de negocio.',
      'Analicé métricas de pruebas para detectar ineficiencias y proponer mejoras.',
    ],
    tags: ['Pruebas exploratorias', 'Planes de prueba', 'Métricas'],
  },
  {
    title: 'Quality Control Analyst Jr',
    company: 'Globant',
    start: '2025-02',
    end: '2025-08',
    summary: 'Probé aplicaciones web y servicios en la nube para Disney Parks.',
    highlights: [
      'Diseñé y ejecuté casos de prueba manuales para aplicaciones web de Disney Parks.',
      'Automaticé las pruebas de API con Bruno para validar la confiabilidad de los servicios.',
      'Documenté los defectos, los clasifiqué por prioridad y severidad, y coordiné el seguimiento de los incidentes hasta su cierre.',
    ],
    tags: ['Pruebas de API', 'Bruno', 'Agile', 'ISTQB'],
  },
  {
    title: 'Quality Control and Test Automation Trainee',
    company: 'Globant',
    start: '2024-07',
    end: '2025-02',
    summary:
      'Automaticé pruebas web, móviles y de API para Disney Parks durante mi práctica.',
    highlights: [
      'Automaticé pruebas con Selenium, Cucumber, RESTAssured y Appium en Java para ampliar la cobertura.',
      'Armé flujos automatizados de pruebas de API con Postman e Insomnia, y validé la integridad de los datos con pruebas de base de datos.',
      'Apliqué BDD con Gherkin en equipos Scrum e hice pruebas de accesibilidad.',
    ],
    tags: ['Java', 'Selenium', 'Cucumber', 'Appium', 'RESTAssured'],
  },
];

export const researchAndProjects: readonly Role[] = [
  {
    title: 'Desarrollador backend',
    company: 'BetterCampus',
    start: '2023-07',
    end: null,
    summary:
      'Desarrollo la API de una plataforma académica con más de 12 mil usuarios.',
    highlights: [
      'Amplío la API en Flask con funciones como la programación de inscripciones y el análisis de la historia académica.',
      'Trabajo con el equipo de frontend para integrar las nuevas funciones de la API en la interfaz.',
      'Documento y comunico cada cambio para que todo el equipo lo entienda.',
    ],
    tags: ['Python', 'Flask', 'API REST', 'Microservicios'],
  },
  {
    title: 'Investigador estudiante de pregrado',
    company: 'ColSWE',
    start: '2026-08',
    end: '2026-12',
    summary:
      'Desarrollé mi trabajo de grado sobre la recuperación de modelos de arquitectura a partir de repositorios de microservicios.',
    highlights: [
      'Trabajo de grado: Recuperación automática de modelos arquitectónicos de software en lenguaje Sarch mediante análisis estático de artefactos en repositorios de sistemas basados en microservicios.',
      'Propuse una estrategia que lee los artefactos de un repositorio y genera un modelo de componentes, conectores y despliegue en Sarch, y la implementé en un prototipo en Python.',
    ],
    tags: ['Arquitectura de software', 'Análisis estático', 'Python'],
  },
];
