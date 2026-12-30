export interface Study {
  title: string;
  institution: string;
  start: string;
  end: string | null;
  detail?: string;
}

const UNAL = 'Universidad Nacional de Colombia';

export const education: readonly Study[] = [
  {
    title: 'Maestría en Ingeniería - Ingeniería de Sistemas y Computación',
    institution: UNAL,
    start: '2027-02',
    end: null,
  },
  {
    title: 'Ingeniería de Sistemas y Computación',
    institution: UNAL,
    start: '2021-02',
    end: '2026-12',
  },
  {
    title: 'Curso de posgrado: Análisis y Visualización de Datos',
    institution: UNAL,
    start: '2026-01',
    end: '2026-03',
  },
  {
    title: 'Curso de posgrado: Calidad de Software',
    institution: UNAL,
    start: '2025-11',
    end: '2025-12',
  },
  {
    title: 'Diplomado en Ingeniería de Software Avanzada',
    institution: UNAL,
    start: '2025-03',
    end: '2025-07',
    detail:
      'Arquitectura de software a gran escala, fundamentos de DevOps y SRE, y transformación digital.',
  },
  {
    title:
      'Diplomado en Introducción a la Investigación y Publicación Académica',
    institution: UNAL,
    start: '2024-03',
    end: '2024-06',
  },
  {
    title: 'Mantenimiento de Sistemas de Automatización Industrial',
    institution: 'Servicio Nacional de Aprendizaje (SENA)',
    start: '2018-01',
    end: '2020-12',
  },
];
