import type { ProjectImage } from '../types/content';
import screen1 from '../assets/images/kupcoz/studio-7x7.webp';
import screen2 from '../assets/images/kupcoz/home.webp';
import screen3 from '../assets/images/kupcoz/adaptive-playback.webp';
import screen4 from '../assets/images/kupcoz/physical-editor.webp';
import screen5 from '../assets/images/kupcoz/reduction-guide.webp';
import screen6 from '../assets/images/kupcoz/catalog.webp';
import screen7 from '../assets/images/kupcoz/studio-3x3.webp';
import screen8 from '../assets/images/kupcoz/dodecahedron.webp';
import screen9 from '../assets/images/kupcoz/square-1.webp';
import screen10 from '../assets/images/kupcoz/bicube.webp';
import screen11 from '../assets/images/kupcoz/pyramid-guide.webp';
import screen12 from '../assets/images/kupcoz/help.webp';
import screen13 from '../assets/images/kupcoz/mobile-home.webp';
import screen14 from '../assets/images/kupcoz/mobile-studio.webp';
import screen15 from '../assets/images/kupcoz/mobile-catalog.webp';
import screen16 from '../assets/images/kupcoz/mobile-solution.webp';
import screen17 from '../assets/images/kupcoz/tablet-studio.webp';
import logo from '../assets/images/kupcoz/logo.webp';
import logoLight from '../assets/images/kupcoz/logo-light.webp';
import icon from '../assets/images/kupcoz/icon.webp';

// Approved real application screens, in the source manifest order.
export const kupcozGallery: ProjectImage[] = [
  {
    src: screen1,
    alt: {
      tr: 'Açık sahnede karıştırılmış 7×7 küp ve katman kontrolleri.',
      en: 'Scrambled 7×7 cube in the light scene with layer controls.',
    },
    caption: { tr: '7×7 simülatörü', en: '7×7 simulator' },
  },
  {
    src: screen2,
    alt: {
      tr: 'KüpÇöz ana sayfası, mavi ve kırmızı yüzlü 3B küp ile iki giriş düğmesini gösteriyor.',
      en: 'KüpÇöz homepage with a blue-and-red 3D cube and two entry buttons.',
    },
    caption: { tr: 'Ana sayfa', en: 'Homepage' },
  },
  {
    src: screen3,
    alt: {
      tr: 'Karıştırılmış 3×3 küpün yanında çözüm hamle dizisi ve oynatma kontrolleri.',
      en: 'Solution moves and playback controls beside a scrambled 3×3 cube.',
    },
    caption: { tr: '3×3 çözüm oynatma', en: '3×3 solution playback' },
  },
  {
    src: screen4,
    alt: {
      tr: 'Kendi 3×3 küpünün renklerini girmek için açılmış yüz düzenleyicisi.',
      en: 'Face editor for entering the colors of a physical 3×3 cube.',
    },
    caption: { tr: 'Fiziksel renk editörü', en: 'Physical cube color editor' },
  },
  {
    src: screen5,
    alt: {
      tr: '7×7 rehberinin girişinde üç boyutlu küp, vurgulanan köşe ve çözüm aşamaları.',
      en: '3D cube, highlighted corner and solution stages in the 7×7 guide introduction.',
    },
    caption: { tr: '7×7 çözüm rehberi', en: '7×7 solution guide' },
  },
  {
    src: screen6,
    alt: {
      tr: 'Kategorilere ve aramaya sahip yatay bulmaca kataloğu.',
      en: 'Horizontal puzzle catalog with category filters and search.',
    },
    caption: { tr: 'Bulmaca kataloğu', en: 'Puzzle catalog' },
  },
  {
    src: screen7,
    alt: {
      tr: 'Karışık 3×3 küpün yanında elle yüz döndürme ve karıştırma kontrolleri.',
      en: 'Manual face-turn and scramble controls beside a mixed 3×3 cube.',
    },
    caption: { tr: '3×3 çalışma alanı', en: '3×3 workspace' },
  },
  {
    src: screen8,
    alt: {
      tr: 'Koyu sahnede karışık 12 yüzlü bulmaca ve yüz seçim kontrolleri.',
      en: 'Scrambled dodecahedral puzzle in the dark scene with face controls.',
    },
    caption: { tr: '12 yüzlü bulmaca', en: 'Dodecahedral puzzle' },
  },
  {
    src: screen9,
    alt: {
      tr: 'Döndürülmüş katmanları farklı bir şekil oluşturan Square-1 modeli.',
      en: 'A Square-1 model whose turned layers form a different shape.',
    },
    caption: { tr: 'Square-1 şekil değişimi', en: 'Square-1 shape shifting' },
  },
  {
    src: screen10,
    alt: {
      tr: 'Bağlı parçaları görünen karıştırılmış Bicube ve hareket paneli.',
      en: 'Scrambled Bicube with bandaged pieces and the move panel.',
    },
    caption: { tr: 'Bağlı parçalı Bicube', en: 'Bandaged Bicube' },
  },
  {
    src: screen11,
    alt: {
      tr: 'Piramit bulmaca için üç boyutlu örnek ve adım adım çözüm rehberi.',
      en: 'A 3D example and step-by-step guide for the pyramid puzzle.',
    },
    caption: { tr: 'Piramit bulmaca dersi', en: 'Pyramid puzzle lesson' },
  },
  {
    src: screen12,
    alt: {
      tr: '3×3 simülatöründe klavye ve hareket kontrolleri için açılan yardım paneli.',
      en: 'Help panel with keyboard and move controls in the 3×3 simulator.',
    },
    caption: { tr: 'Simülatör yardımı', en: 'Simulator help' },
  },
  {
    src: screen13,
    alt: {
      tr: 'Dar ekranda başlık, iki giriş düğmesi ve podyum üzerindeki küp.',
      en: 'Title, two entry buttons and the cube on its plinth in a narrow viewport.',
    },
    caption: { tr: 'Mobil ana sayfa', en: 'Mobile homepage' },
  },
  {
    src: screen14,
    alt: {
      tr: 'Telefon boyutunda karışık 4×4 küp ve stüdyo kontrolleri.',
      en: 'Scrambled 4×4 cube and studio controls in a phone-sized viewport.',
    },
    caption: { tr: 'Mobil 4×4 stüdyo', en: 'Mobile 4×4 studio' },
  },
  {
    src: screen15,
    alt: {
      tr: 'Telefon boyutunda arama alanı, filtre ve bulmaca kartları.',
      en: 'Search, filtering and puzzle cards in a phone-sized viewport.',
    },
    caption: { tr: 'Mobil katalog', en: 'Mobile catalog' },
  },
  {
    src: screen16,
    alt: {
      tr: 'Telefon görünümünde 3×3 çözüm zaman çizelgesi ve adım kontrolleri.',
      en: '3×3 solution timeline and step controls in a phone-sized viewport.',
    },
    caption: { tr: 'Mobil çözüm kontrolleri', en: 'Mobile solution controls' },
  },
  {
    src: screen17,
    alt: {
      tr: 'Tablet boyutunda koyu sahnede karıştırılmış 7×7 küp.',
      en: 'Scrambled 7×7 cube with the dark scene in a tablet-sized viewport.',
    },
    caption: { tr: 'Tablet 7×7 stüdyo', en: 'Tablet 7×7 studio' },
  },
];

export const kupcozLogo: ProjectImage = {
  src: logo,
  alt: { tr: 'KüpÇöz logosu.', en: 'KüpÇöz logo.' },
};
export const kupcozLogoLight: ProjectImage = {
  src: logoLight,
  alt: { tr: 'KüpÇöz logosu.', en: 'KüpÇöz logo.' },
};

export const kupcozIcon: ProjectImage = {
  src: icon,
  alt: { tr: 'KüpÇöz uygulama simgesi.', en: 'KüpÇöz app icon.' },
};
