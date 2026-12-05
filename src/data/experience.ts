import type { Localized } from '../types/content';

export interface Experience {
  id: string;
  organization: string;
  role: Localized<string>;
  location: string;
  startDate: string;
  endDate: string;
  period: Localized<string>;
  responsibilities: Localized<string[]>;
}

// Dates and responsibilities are taken from the unchanged approved TR/EN CVs.
export const experience: Experience[] = [
  {
    id: 'urge-internship',
    organization: 'UR-GE Yazılım',
    role: {
      tr: 'Yazılım Geliştirme Stajyeri',
      en: 'Software Development Intern',
    },
    location: 'İnegöl, Bursa',
    startDate: '2025-06',
    endDate: '2025-07',
    period: { tr: 'Haziran – Temmuz 2025', en: 'June – July 2025' },
    responsibilities: {
      tr: [
        'Hata analizi, test senaryoları, veri doğrulama ve ekip içi kod incelemelerinde görev aldım.',
        'HTML, CSS ve JavaScript ile responsive web arayüzleri geliştirdim; mevcut arayüzlerin kullanılabilirliğini iyileştirdim.',
        'Kodun okunabilirliğini ve sürdürülebilirliğini artıran refactoring çalışmalarına katkı sağladım.',
      ],
      en: [
        'Participated in bug analysis, test case design, data validation and team code reviews.',
        'Built responsive web interfaces with HTML, CSS and JavaScript, and improved the usability of existing interfaces.',
        'Contributed to refactoring to improve code readability and maintainability.',
      ],
    },
  },
];
