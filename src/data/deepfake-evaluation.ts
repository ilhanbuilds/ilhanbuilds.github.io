import type { Localized } from '../types/content';

interface ModelEvaluation {
  label: Localized<string>;
  model: string;
  dataset: Localized<string>;
  accuracy: number;
  macroF1?: number;
  meanFrames?: number;
}

export const deepfakeEvaluation: ModelEvaluation[] = [
  {
    label: { tr: 'Fotoğraf', en: 'Photo' },
    model: 'EfficientNet-B0 V3 Robust',
    dataset: {
      tr: '140k Real and Fake Faces · 20.000 temiz test görüntüsü',
      en: '140k Real and Fake Faces · 20,000 clean test images',
    },
    accuracy: 99.635,
  },
  {
    label: { tr: 'Video', en: 'Video' },
    model: 'SBI EfficientNet-B4',
    dataset: {
      tr: 'VIDEO-HOLDOUT · 518 video · belirsiz sonuçlarda 6 kareden 12 kareye',
      en: 'VIDEO-HOLDOUT · 518 videos · expands from 6 to 12 frames for uncertain results',
    },
    accuracy: 97.4903,
    macroF1: 0.97207,
    meanFrames: 6.23,
  },
];
