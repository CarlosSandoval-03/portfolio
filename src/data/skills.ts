export interface SkillGroup {
  title: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Calidad y pruebas',
    skills: [
      'Pruebas funcionales y de regresión',
      'Pruebas de API',
      'Planes de prueba y trazabilidad',
      'Pruebas basadas en datos',
      'Gestión de defectos',
      'UAT',
    ],
  },
  {
    title: 'Automatización',
    skills: [
      'Selenium',
      'Cucumber',
      'RESTAssured',
      'Appium',
      'JUnit',
      'TestNG',
      'Bruno',
      'Postman',
    ],
  },
  {
    title: 'Lenguajes',
    skills: ['Python', 'Java', 'TypeScript', 'SQL', 'C'],
  },
  {
    title: 'Backend y nube',
    skills: ['Flask', 'Microservicios', 'AWS Lambda', 'CI/CD', 'Git', 'Maven'],
  },
];
