import type { ImageMetadata } from 'astro';
import type { Localized } from '../types/content';
import odooCertificate from '../assets/certificates/odoo.webp';

interface LearningRecord {
  id: string;
  issuer: string;
  title: Localized<string>;
  description: Localized<string>;
  status: 'completed' | 'in-progress';
  date?: string;
  dateLabel?: Localized<string>;
  durationHours?: number;
  documentTitle?: string;
  preview?: ImageMetadata;
  previewAlt?: Localized<string>;
  verificationUrl?: string;
}

export const certifications: LearningRecord[] = [
  {
    id: 'odoo-technical-workshop',
    issuer: 'Odoo',
    title: { tr: 'Odoo Technical Workshop', en: 'Odoo Technical Workshop' },
    documentTitle: 'Recognition of Completion',
    description: {
      tr: '8 saatlik Odoo teknik atölyesini tamamladım.',
      en: 'Completed the 8-hour Odoo technical workshop.',
    },
    status: 'completed',
    date: '2026-10-07',
    dateLabel: { tr: '7 Ekim 2026', en: 'October 7, 2026' },
    durationHours: 8,
    preview: odooCertificate,
    previewAlt: {
      tr: 'İlhan Kılıç adına düzenlenen Odoo Technical Workshop tamamlama belgesi, 7 Ekim 2026.',
      en: 'Odoo Technical Workshop completion document awarded to İlhan Kılıç, October 7, 2026.',
    },
  },
  {
    id: 'siber-vatan',
    issuer: 'Siber Vatan',
    title: {
      tr: 'Siber Vatan Eğitim Programı',
      en: 'Siber Vatan Training Program',
    },
    description: {
      tr: 'Ağ analizi, Linux, siber güvenlik ve uygulamalı çalışmalar üzerine eğitimim devam ediyor. Henüz sertifika almadım.',
      en: 'Ongoing training in network analysis, Linux, cybersecurity and practical exercises. No certificate has been awarded yet.',
    },
    status: 'in-progress',
  },
];
