import type { Project, ProjectImage } from '../types/content';
import mouseLogo from '../assets/images/mouseguardml/logo.webp';
import mouseHomeTr from '../assets/images/mouseguardml/home-tr.webp';
import mouseHomeEn from '../assets/images/mouseguardml/home-en.webp';
import mouseRecording from '../assets/images/mouseguardml/live-recording.webp';
import mouseResult from '../assets/images/mouseguardml/synthetic-result.webp';
import mouseTrajectory from '../assets/images/mouseguardml/trajectory.webp';
import mouseMatrix from '../assets/images/mouseguardml/confusion-matrix.webp';
import kuduzLogo from '../assets/images/kuduzllm/logo.webp';
import kuduzHome from '../assets/images/kuduzllm/mobile-home.webp';
import kuduzIntake from '../assets/images/kuduzllm/mobile-intake.webp';
import kuduzExposure from '../assets/images/kuduzllm/mobile-exposure.webp';
import kuduzResult from '../assets/images/kuduzllm/mobile-result.webp';
import kuduzStudio from '../assets/images/kuduzllm/studio-rules.webp';

function screenshot(
  src: ProjectImage['src'],
  tr: string,
  en: string,
): ProjectImage {
  return { src, alt: { tr, en } };
}

export const researchProjects: Project[] = [
  {
    id: 'kuduzllm',
    slug: 'kuduzllm',
    title: 'KuduzLLM',
    year: 2026,
    verifiedDate: '2026-11-20',
    timelineOrder: 12,
    status: 'in-development',
    category: { tr: 'Bitirme projesi', en: 'Capstone project' },
    technologies: [
      'React Native',
      'Expo',
      'TypeScript',
      'Python',
      'FastAPI',
      'LoRA',
      'RAG',
    ],
    collaboration: 'team',
    visibility: 'private',
    logo: screenshot(
      kuduzLogo,
      'KuduzLLM uygulama simgesi',
      'KuduzLLM app icon',
    ),
    gallery: [
      screenshot(
        kuduzHome,
        'Android emülatörü · sentetik vakalarla mobil ana sayfa',
        'Android emulator · mobile home with synthetic cases',
      ),
      screenshot(
        kuduzIntake,
        'Android emülatörü · sentetik hasta bilgileri formu',
        'Android emulator · synthetic patient information form',
      ),
      screenshot(
        kuduzExposure,
        'Android emülatörü · sentetik maruziyet bilgileri formu',
        'Android emulator · synthetic exposure information form',
      ),
      screenshot(
        kuduzResult,
        'Android emülatörü · sentetik vaka için cihazdaki V6.0 kural motorunun çıktısı',
        'Android emulator · output from the on-device V6.0 rule engine for a synthetic case',
      ),
    ],
    researchGallery: [
      screenshot(
        kuduzStudio,
        'Research Studio · sentetik vaka için bağımsız kural motoru ve karar izi',
        'Research Studio · standalone rule engine and decision trace for a synthetic case',
      ),
    ],
    researchResults: {
      tr: {
        title: 'V6.0 D4 deney sonuçları',
        scope:
          'Qwen 3.5 27B + LoRA + RAG, 92 ayrılmış test profili. Ölçümler araştırma referansıyla uyumu gösterir. Klinik doğrulama bu deneyin kapsamı dışındadır.',
        metrics: [
          {
            label: 'Alternatif aşı şeması kabulü',
            value: '85/92 (%92,39)',
            definition:
              'Referansta birden çok şema kabul edildiğinde, kabul edilen bir şema ile diğer dört alanın tümü eşleşir.',
          },
          {
            label: 'Katı tam eşleşme',
            value: '78/92 (%84,78)',
            definition:
              'Kategori, aşı gerekliliği, aşı şeması, immünglobulin ve hayvan gözlemi alanlarının tamamı referansla birebir eşleşir.',
          },
        ],
      },
      en: {
        title: 'V6.0 D4 experiment results',
        scope:
          'Qwen 3.5 27B + LoRA + RAG, evaluated on 92 held-out test profiles. The metrics measure agreement with a research reference. Clinical validation was outside the scope of this experiment.',
        metrics: [
          {
            label: 'Alternative vaccine schedule accepted',
            value: '85/92 (92.39%)',
            definition:
              'When the reference accepts multiple schedules, one accepted schedule and all four other fields must match.',
          },
          {
            label: 'Strict exact match',
            value: '78/92 (84.78%)',
            definition:
              'All five fields must match the reference exactly: category, vaccine requirement, vaccine schedule, immunoglobulin and animal observation.',
          },
        ],
      },
    },
    translations: {
      tr: {
        summary:
          'İlhan Kılıç ve Eda Karakoç’un kuduz şüphesinde risk değerlendirmesi ve klinik karar desteği üzerine ortak bitirme projesi.',
        cardSummary:
          'Kuduz maruziyetinde karar desteği için mobil ve yerel araştırma prototipi.',
        overview:
          'Araştırma prototipi, Android emülatöründe sentetik vakalarla form akışını ve cihazdaki V6.0 kural motorunun değerlendirmesini gösterir. Mobil galeri bu yerel motorun çıktısını içerir. Qwen 3.5 deneyleri ayrı yürütülmüştür.',
        technicalDetails:
          'Mobil uygulama React Native, Expo ve TypeScript kullanır. Ayrı React ve FastAPI tabanlı Research Studio, yerel kural motorunun karar izini incelemeyi, rehber aramasını ve kaydedilmiş LLM deneylerinin toplu karşılaştırmasını sağlar.',
        process:
          'D4 deneyinde LoRA ile uyarlanan modelin istemine RAG ile seçilen rehber parçaları eklendi. Çıktılar, beş alan üzerinden sabit araştırma referansıyla karşılaştırıldı.',
      },
      en: {
        summary:
          'A capstone by İlhan Kılıç and Eda Karakoç investigating risk assessment and clinical decision support for suspected rabies exposure.',
        cardSummary:
          'A mobile and local research prototype for rabies exposure decision support.',
        overview:
          'The research prototype demonstrates a synthetic case workflow in the Android emulator and an assessment from the on-device V6.0 rule engine. The mobile gallery shows that local engine output. The Qwen 3.5 experiments were conducted separately.',
        technicalDetails:
          'The mobile app uses React Native, Expo and TypeScript. A separate React and FastAPI Research Studio supports inspection of the local rule engine’s decision trace, guideline search and comparison of recorded aggregate LLM results.',
        process:
          'In the D4 experiment, RAG selected guideline passages to include in the prompt of a LoRA-adapted model. Outputs were compared with a fixed research reference across five fields.',
      },
    },
  },
  {
    id: 'mouseguardml',
    slug: 'mouseguardml',
    title: 'MouseGuard ML',
    year: 2026,
    verifiedDate: '2026-11-30',
    timelineOrder: 13,
    category: {
      tr: 'Makine öğrenmesi araştırması',
      en: 'Machine learning research',
    },
    technologies: [
      'Python',
      'Streamlit',
      'scikit-learn',
      'FastAPI',
      'HTML Canvas',
    ],
    collaboration: 'team',
    visibility: 'public',
    repositoryUrl: 'https://github.com/edakarakocc/MouseGuardML',
    logo: screenshot(
      mouseLogo,
      'MouseGuard ML işareti',
      'MouseGuard ML symbol',
    ),
    gallery: [
      screenshot(
        mouseHomeTr,
        'Türkçe Studio ana sayfası ve veri kapsamı',
        'Turkish Studio home and dataset coverage',
      ),
      screenshot(
        mouseHomeEn,
        'İngilizce Studio ana sayfası ve veri kapsamı',
        'English Studio home and dataset coverage',
      ),
      screenshot(
        mouseRecording,
        'Canlı Demo · fare kaydı başlamadan önceki yerel Studio arayüzü',
        'Live Demo · local Studio before pointer recording',
      ),
      screenshot(
        mouseResult,
        'Yerel Studio · sentetik fare hareketi için kayıtlı modelin tahmini',
        'Local Studio · saved model prediction for synthetic pointer input',
      ),
      screenshot(
        mouseTrajectory,
        'Yörünge Analizi · 15 saniyelik deney ve test ayrımı seçicileri',
        'Trajectory Analysis · selectors for the 15-second experiment and test split',
      ),
      screenshot(
        mouseMatrix,
        '738 test segmentinin hata matrisi · iki orta seviye bot segmenti insan olarak tahmin edildi',
        'Confusion matrix for 738 test segments · two moderate-bot segments were predicted as human',
      ),
    ],
    researchResults: {
      tr: {
        title: 'Gradient Boosting test sonuçları',
        scope:
          '15 saniyelik deneyin 738 ayrılmış test segmenti. Katılımcı düzeyinde bağımsızlık doğrulanmadı.',
        metrics: [
          { label: 'Doğruluk', value: '%99,73' },
          { label: 'Macro F1', value: '%99,55' },
        ],
      },
      en: {
        title: 'Gradient Boosting test results',
        scope:
          '738 held-out test segments from the 15-second experiment. Participant-level independence was unverified.',
        metrics: [
          { label: 'Accuracy', value: '99.73%' },
          { label: 'Macro F1', value: '99.55%' },
        ],
      },
    },
    translations: {
      tr: {
        summary:
          'İlhan Kılıç ve Eda Karakoç’un fare hareketlerinden insan, orta seviye bot ve gelişmiş bot davranışlarını sınıflandıran ortak araştırma projesi.',
        cardSummary:
          'Fare hareketlerinden insan ve bot ayrımı, canlı kayıt ve yörünge analizi.',
        overview:
          'Yerelde çalışan Streamlit Studio, 15 saniyelik tarayıcı kaydını veya etiketli bot örneklerini işler. Kayıtlı modelin tahminini, sınıf olasılıklarını ve hareket ölçümlerini gösterir. Yörünge Analizi, seçili deney ve veri ayrımında hareket izlerini ortak ölçekte karşılaştırır.',
        technicalDetails:
          'JavaScript ve HTML Canvas fare hareketlerini toplar ve çizer. scikit-learn tabanlı Gradient Boosting modeli, süre, mesafe, hız ve doğrusallık dahil sekiz hareket özelliği kullanır. Aynı kayıtlı model yapılandırılmış girdilerle yerel FastAPI servisinden de çalıştırılabilir.',
        process:
          '265 özgün oturum, segmentlere ayrılmadan önce gruplara göre eğitim, doğrulama ve test kümelerine dağıtıldı. Yedi deney düzeni bu oturumlardan 51.926 örnek türetti. Aynı oturum birden fazla deney düzeninde yer alabilir.',
      },
      en: {
        summary:
          'Joint research by İlhan Kılıç and Eda Karakoç on classifying human, moderate-bot and advanced-bot behaviour from mouse movements.',
        cardSummary:
          'Human and bot classification from mouse movements, with live recording and trajectory analysis.',
        overview:
          'The local Streamlit Studio processes a 15-second browser recording or a labelled bot example. It shows the saved model’s prediction, class probabilities and movement measurements. Trajectory Analysis compares traces at a common scale for a selected experiment and split.',
        technicalDetails:
          'JavaScript and HTML Canvas collect and plot pointer input. The scikit-learn Gradient Boosting model uses eight movement features including elapsed time, distance, speed and straightness. The same saved model is available to structured inputs through a local FastAPI service.',
        process:
          'The 265 original sessions were assigned to training, validation and test sets by group before segmentation. Seven experiment variants yielded 51,926 examples from those sessions. Underlying sessions can recur across experiment variants.',
      },
    },
  },
];
