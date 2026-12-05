import type { Localized } from '../types/content';

export interface Education {
  id: string;
  institution: Localized<string>;
  program: Localized<string>;
  location: string;
  startYear: number;
  expectedGraduationYear: number;
  status: 'in-progress';
  period: Localized<string>;
}

export const education: Education[] = [
  {
    id: 'bakircay-computer-engineering',
    institution: {
      tr: 'İzmir Bakırçay Üniversitesi',
      en: 'İzmir Bakırçay University',
    },
    program: { tr: 'Bilgisayar Mühendisliği', en: 'Computer Engineering' },
    location: 'Menemen, İzmir',
    startYear: 2023,
    expectedGraduationYear: 2027,
    status: 'in-progress',
    period: {
      tr: '2023 – devam ediyor · Beklenen mezuniyet: 2027',
      en: '2023 – present · Expected graduation: 2027',
    },
  },
];
