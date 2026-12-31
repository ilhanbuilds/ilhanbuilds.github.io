import rackerEn from '../assets/covers/racker-en.webp';
import dinocore from '../assets/covers/dinocore.webp';
import dinocoreEn from '../assets/covers/dinocore-en.webp';
import secureface from '../assets/covers/secureface.webp';
import securefaceEn from '../assets/covers/secureface-en.webp';
import kupcozTr from '../assets/covers/kupcoz-cover-tr.webp';
import kupcozEn from '../assets/covers/kupcoz-cover-en.webp';
import deepfakedetection from '../assets/covers/deepfake-detection.webp';
import deepfakedetectionEn from '../assets/covers/deepfake-detection-en.webp';
import type { Locale, ProjectImage } from '../types/content';
import idleoyun from '../assets/covers/idleoyun.webp';
import idleoyunEn from '../assets/covers/idleoyun-en.webp';
import calculator from '../assets/covers/calculator.webp';
import calculatorEn from '../assets/covers/calculator-en.webp';
import hcjeditor from '../assets/covers/hcjeditor.webp';
import hcjeditorEn from '../assets/covers/hcjeditor-en.webp';
import kutlumi from '../assets/covers/kutlumi.webp';
import kutlumiEn from '../assets/covers/kutlumi-en.webp';
import lina from '../assets/covers/lina.webp';
import linaEn from '../assets/covers/lina-en.webp';
import bilekten from '../assets/covers/bilekten.webp';
import bilektenEn from '../assets/covers/bilekten-en.webp';
import mouseGuardTr from '../assets/covers/mouseguardml-cover-tr.webp';
import mouseGuardEn from '../assets/covers/mouseguardml-cover-en.webp';
import kuduzTr from '../assets/covers/kuduzllm-cover-tr.webp';
import kuduzEn from '../assets/covers/kuduzllm-cover-en.webp';

const mouseGuardAlt = {
  tr: 'MouseGuard ML tanıtımı ve fare hareketlerini karşılaştıran Studio ana sayfası.',
  en: 'MouseGuard ML cover and Studio home comparing mouse movement patterns.',
};
const kuduzAlt = {
  tr: 'KuduzLLM tanıtımı, sentetik vaka ekranları ve araştırma referansıyla uyum sonuçları.',
  en: 'KuduzLLM cover, synthetic case screens and research reference agreement results.',
};

// Promotional compositions are distinct from the approved screenshot inventory.
// Missing entries intentionally retain the project's original approved image.
export const promotionalCovers: Partial<
  Record<string, Partial<Record<Locale, ProjectImage>>>
> = {
  mouseguardml: {
    tr: { src: mouseGuardTr, alt: mouseGuardAlt },
    en: { src: mouseGuardEn, alt: mouseGuardAlt },
  },
  kuduzllm: {
    tr: { src: kuduzTr, alt: kuduzAlt },
    en: { src: kuduzEn, alt: kuduzAlt },
  },
  racker: {
    en: {
      src: rackerEn,
      alt: {
        tr: 'Racker özgün tanıtım tasarımının İngilizce karşılığı; uygulama ekranları korunmuştur.',
        en: 'Racker original promotional design with English text and unchanged application screens.',
      },
    },
  },
  dinocore: {
    tr: {
      src: dinocore,
      alt: {
        tr: 'DinoCore tanıtımı: erken aşama Unity idle oyun prototipi.',
        en: 'DinoCore promotional artwork: an early Unity idle game prototype.',
      },
    },
    en: {
      src: dinocoreEn,
      alt: {
        tr: 'DinoCore tanıtımı: erken aşama Unity idle oyun prototipi.',
        en: 'DinoCore promotional artwork: an early Unity idle game prototype.',
      },
    },
  },
  secureface: {
    tr: {
      src: secureface,
      alt: {
        tr: 'SecureFace tanıtımı: yüz gizliliği üzerine ekip araştırması.',
        en: 'SecureFace promotional artwork: team research on face privacy.',
      },
    },
    en: {
      src: securefaceEn,
      alt: {
        tr: 'SecureFace tanıtımı: yüz gizliliği üzerine ekip araştırması.',
        en: 'SecureFace promotional artwork: team research on face privacy.',
      },
    },
  },
  rubikrl: {
    tr: {
      src: kupcozTr,
      alt: {
        tr: 'KüpÇöz tanıtımı: 3B bulmaca stüdyosu ve gerçek Türkçe 7×7 uygulama ekranı.',
        en: 'KüpÇöz promotional artwork: a 3D puzzle studio with the real Turkish 7×7 application interface.',
      },
    },
    en: {
      src: kupcozEn,
      alt: {
        tr: 'KüpÇöz tanıtımı: 3B bulmaca stüdyosu ve gerçek Türkçe 7×7 uygulama ekranı.',
        en: 'KüpÇöz promotional artwork: a 3D puzzle studio with the real Turkish 7×7 application interface.',
      },
    },
  },
  'deepfake-detection': {
    tr: {
      src: deepfakedetection,
      alt: {
        tr: 'Deepfake Detection tanıtımı: temsili görsel; gerçek model sonucu veya skor içermez.',
        en: 'Deepfake Detection promotional artwork: illustrative imagery with no actual model result or score.',
      },
    },
    en: {
      src: deepfakedetectionEn,
      alt: {
        tr: 'Deepfake Detection tanıtımı: temsili görsel; gerçek model sonucu veya skor içermez.',
        en: 'Deepfake Detection promotional artwork: illustrative imagery with no actual model result or score.',
      },
    },
  },
  bilekten: {
    tr: {
      src: bilekten,
      alt: {
        tr: 'Bilekten tanıtım kompozisyonu: Android ve Wear OS ile telefon kontrolleri.',
        en: 'Bilekten promotional composition: phone controls with Android and Wear OS.',
      },
    },
    en: {
      src: bilektenEn,
      alt: {
        tr: 'Bilekten için İngilizce tanıtım ve özgün Türkçe saat ekranı.',
        en: 'Bilekten promotional composition with English text and the original Turkish watch interface.',
      },
    },
  },
  idleoyun: {
    tr: {
      src: idleoyun,
      alt: {
        tr: 'IdleOyun tanıtım kompozisyonu: ilk Python tıklama oyunu.',
        en: 'IdleOyun promotional composition: the first Python clicker game.',
      },
    },
    en: {
      src: idleoyunEn,
      alt: {
        tr: 'IdleOyun için İngilizce tanıtım ve özgün Türkçe oyun ekranı.',
        en: 'IdleOyun promotional composition with English text and the original Turkish game view.',
      },
    },
  },
  calculator: {
    tr: {
      src: calculator,
      alt: {
        tr: 'Calculator tanıtım kompozisyonu: temel işlemler için Windows Forms uygulaması.',
        en: 'Calculator promotional composition: a Windows Forms app for basic arithmetic.',
      },
    },
    en: {
      src: calculatorEn,
      alt: {
        tr: 'Calculator için İngilizce tanıtım ve özgün Windows Forms ekranı.',
        en: 'Calculator promotional composition with English text and the original Windows Forms view.',
      },
    },
  },
  hcjeditor: {
    tr: {
      src: hcjeditor,
      alt: {
        tr: 'HCJEditor tanıtım kompozisyonu: HTML, CSS ve JavaScript ile canlı ön izleme.',
        en: 'HCJEditor promotional composition: HTML, CSS and JavaScript with live preview.',
      },
    },
    en: {
      src: hcjeditorEn,
      alt: {
        tr: 'HCJEditor için İngilizce tanıtım ve özgün Türkçe editör ekranı.',
        en: 'HCJEditor promotional composition with English text and the original Turkish editor view.',
      },
    },
  },
  kutlumi: {
    tr: {
      src: kutlumi,
      alt: {
        tr: 'Kutlumi tanıtım kompozisyonu: mesajlar, temalar ve kutlama zarfları.',
        en: 'Kutlumi promotional composition: messages, themes and celebration envelopes.',
      },
    },
    en: {
      src: kutlumiEn,
      alt: {
        tr: 'Kutlumi için İngilizce tanıtım ve onaylı Türkçe demo ekranı.',
        en: 'Kutlumi promotional composition with English text and the approved Turkish demo view.',
      },
    },
  },
  lina: {
    tr: {
      src: lina,
      alt: {
        tr: 'Lina tanıtım kompozisyonu: yerel masaüstü asistanının kayıtlı arayüzü.',
        en: 'Lina promotional composition: a recorded view of the local desktop assistant.',
      },
    },
    en: {
      src: linaEn,
      alt: {
        tr: 'Lina için İngilizce tanıtım; geliştirmeye ara verildiği ve özgün Türkçe arayüz belirtilir.',
        en: 'Lina promotional composition: development paused, with English text and the recorded Turkish interface.',
      },
    },
  },
};
