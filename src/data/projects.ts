import { rackerStoreImages } from './racker-store-images';
import type { Project } from '../types/content';
import { projectImages } from './project-images';
import { researchProjects } from './research-projects';

// Only information approved for public display belongs in this file.
export const projects: Project[] = [
  {
    id: 'idleoyun',
    ...projectImages.idleoyun,
    slug: 'idleoyun',
    title: 'IdleOyun',
    year: 2024,
    timelineOrder: 1,
    category: { en: 'First steps', tr: 'İlk adımlar' },
    technologies: ['Python', 'PyQt5'],
    visibility: 'public',
    collaboration: 'solo',
    repositoryUrl: 'https://github.com/ilhanbuilds/idleOyun',
    translations: {
      en: {
        cardSummary:
          'My first small clicker game, written in Python with PyQt5.',
        technicalDetails:
          'Python game rules drive the PyQt5 menu, game and shop windows. The original desktop version stores progress in a local text file.',
        summary:
          'My first small Python game, built around clicking, earning currency and buying upgrades.',
        overview:
          'Click to earn currency and buy strength in the shop. Rebirth and prestige change earning multipliers as you progress.',
      },
      tr: {
        cardSummary: 'Python ve PyQt5 ile yazdığım ilk küçük tıklama oyunu.',
        technicalDetails:
          'Python ve PyQt5 oyun kurallarını menü, oyun ve market pencerelerine bağlar. Özgün masaüstü sürümü ilerlemeyi yerel bir metin dosyasına kaydeder.',
        summary:
          'Tıklama, para kazanma ve yükseltmeler üzerine kurulu ilk küçük Python oyunum.',
        overview:
          'Tıklayarak para kazanır, marketten güç yükseltmesi alırsınız. Rebirth ve prestige kazanç çarpanlarını değiştirir.',
      },
    },
  },
  {
    id: 'calculator',
    ...projectImages.calculator,
    slug: 'calculator',
    title: 'Calculator',
    year: 2025,
    timelineOrder: 2,
    category: { en: 'Desktop application', tr: 'Masaüstü uygulaması' },
    technologies: ['C#', '.NET Framework', 'Windows Forms'],
    visibility: 'public',
    repositoryUrl: 'https://github.com/ilhanbuilds/Hesap-Makinesi-Form',
    translations: {
      en: {
        cardSummary: 'A Windows Forms calculator for basic integer arithmetic.',
        overview:
          'A Windows Forms app with a numeric keypad, editable display and the four basic operations.',
        technicalDetails:
          'Built in C# on .NET Framework, the form evaluates the four basic operations from left to right using 32-bit integers. The browser demo follows the same order.',
        summary:
          'A small calculator I built while learning desktop interfaces and basic arithmetic operations.',
      },
      tr: {
        cardSummary:
          'Temel tam sayı işlemleri için Windows Forms hesap makinesi.',
        overview:
          'Sayısal tuş takımı, düzenlenebilir ekranı ve dört temel işlemi olan bir Windows Forms uygulaması.',
        technicalDetails:
          'C# ve .NET Framework ile geliştirdiğim form, dört temel işlemi 32 bit tam sayılarla soldan sağa yürütür. Tarayıcı demosu aynı işlem sırasını kullanır.',
        summary:
          'Masaüstü arayüzleri ve temel hesaplama işlemlerini öğrenirken geliştirdiğim küçük bir hesap makinesi.',
      },
    },
  },
  {
    id: 'hcjeditor',
    ...projectImages.hcjeditor,
    slug: 'hcjeditor',
    title: 'HCJEditor',
    year: 2025,
    timelineOrder: 3,
    category: { en: 'Web development', tr: 'Web geliştirme' },
    technologies: ['HTML', 'CSS', 'JavaScript'],
    visibility: 'public',
    repositoryUrl: 'https://github.com/ilhanbuilds/HCJEditor',
    translations: {
      en: {
        cardSummary:
          'A browser editor with live HTML, CSS and JavaScript preview.',
        overview:
          'Edit HTML, CSS and JavaScript in separate panes and see the page update live. The original opens a full HTML document or individual files and exports the result as one HTML file.',
        technicalDetails:
          'The original uses FileReader to read files and a Blob to create the combined HTML download. The isolated portfolio demo supports editing and preview. File opening and downloads are disabled in the demo.',
        summary:
          'A small browser editor with separate HTML, CSS and JavaScript panes and live preview.',
      },
      tr: {
        cardSummary:
          'HTML, CSS ve JavaScript için canlı ön izlemeli tarayıcı editörü.',
        overview:
          'HTML, CSS ve JavaScript ayrı alanlarda düzenlenir, sonuç yanındaki önizlemede güncellenir. Özgün sürüm tam HTML belgesini veya ayrı dosyaları açıp çalışmayı tek bir HTML dosyası olarak dışa aktarabilir.',
        technicalDetails:
          'Özgün editör dosyaları FileReader ile okur, birleştirilmiş HTML dosyasını Blob ile oluşturur. Portfolyodaki yalıtılmış demo düzenleme ve önizleme sunar. Dosya açma ve indirme demo içinde kapalıdır.',
        summary:
          'HTML, CSS ve JavaScript’i ayrı alanlarda yazıp sonucu anlık görebildiğiniz küçük bir tarayıcı editörü.',
      },
    },
  },
  {
    id: 'dinocore',
    ...projectImages.dinocore,
    slug: 'dinocore',
    title: 'DinoCore: Evolution Idle',
    year: 2026,
    timelineOrder: 4,
    category: { en: 'Game development', tr: 'Oyun geliştirme' },
    technologies: ['Unity', 'C#', 'WebGL'],
    visibility: 'public',
    demoUrl: 'https://ilhanbuilds.github.io/DinoCore-Evolution-Idle/',
    repositoryUrl: 'https://github.com/ilhanbuilds/DinoCore-Evolution-Idle',
    translations: {
      en: {
        cardSummary: 'An early idle game prototype built with Unity.',
        overview:
          'Clicks and production rooms generate resources for new rooms and upgrades. Dinosaur bonuses affect production, while rebirth and planets extend progression.',
        technicalDetails:
          'Unity C# components manage production, bonuses and progression. The game saves JSON state in PlayerPrefs and calculates capped offline earnings when reopened. The prototype runs in WebGL.',
        summary:
          'My first Unity idle game prototype, built around production rooms and dinosaur bonuses.',
        process:
          'I used AI-assisted coding tools while building my first playable Unity prototype.',
      },
      tr: {
        cardSummary: 'Unity ile geliştirdiğim erken aşama idle oyun prototipi.',
        overview:
          'Tıklamalar ve üretim odaları kaynak sağlar. Bu kaynaklarla yeni odalar ve yükseltmeler açılır. Dinozor bonusları üretimi etkiler, rebirth ve gezegenler ilerlemeyi genişletir.',
        technicalDetails:
          'Unity’deki C# bileşenleri üretimi, bonusları ve ilerlemeyi yönetir. Oyun durumu JSON olarak PlayerPrefs’e kaydedilir. Yeniden açılışta geçen süreye göre sınırlı çevrimdışı kazanç hesaplanır. Prototip WebGL üzerinden oynanabilir.',
        summary:
          'Odalar ve dinozor bonusları etrafında kaynak üretimi kurduğum ilk Unity idle oyun prototipi.',
        process:
          'Unity ile ilk oynanabilir prototipimi hazırlarken yapay zekâ destekli kodlama araçlarından yararlandım.',
      },
    },
  },
  {
    id: 'kutlumi',
    ...projectImages.kutlumi,
    slug: 'kutlumi',
    title: 'Kutlumi',
    year: 2026,
    timelineOrder: 5,
    category: { en: 'Personal web project', tr: 'Kişisel web projesi' },
    technologies: ['TypeScript', 'Next.js', 'React', 'Supabase'],
    visibility: 'private',
    status: 'unreleased',
    translations: {
      en: {
        cardSummary: 'A web project for creating personal celebration pages.',
        overview:
          'The organizer chooses a theme and shares a contribution link to collect messages. The recipient follows a sequence of character and envelope scenes to open them.',
        technicalDetails:
          'Next.js separates creation, contribution, management and viewing routes. The interface uses React and TypeScript, and a Supabase-backed repository manages celebration data.',
        summary:
          'My unpublished web project bringing messages, music and gift images together in a shared celebration.',
      },
      tr: {
        cardSummary:
          'Kişisel kutlama sayfaları hazırlamak için geliştirdiğim web projesi.',
        overview:
          'Kutlamayı hazırlayan kişi bir tema seçer ve katkı bağlantısıyla mesaj toplar. Ziyaretçi kutlama sayfasında karakter ve zarf sahnelerinden geçerek mesajları açar.',
        technicalDetails:
          'Next.js rotaları oluşturma, katkı, yönetim ve ziyaretçi akışlarını ayırır. Arayüz React ve TypeScript ile yazıldı. Kutlama verileri Supabase tabanlı bir erişim katmanından yönetilir.',
        summary:
          'Mesajları, müziği ve hediye görsellerini ortak bir kutlamada buluşturan, henüz yayınlanmamış web projem.',
      },
    },
  },
  {
    id: 'lina',
    ...projectImages.lina,
    slug: 'lina',
    title: 'Lina',
    year: 2026,
    timelineOrder: 6,
    category: { en: 'Desktop assistant', tr: 'Masaüstü asistanı' },
    technologies: ['Python', 'PySide6', 'Ollama', 'SQLite'],
    visibility: 'public',
    status: 'on-hold',
    repositoryUrl: 'https://github.com/ilhanbuilds/Lina',
    translations: {
      en: {
        cardSummary:
          'A desktop assistant using local models; development is paused.',
        technicalDetails:
          'The Python interface is separate from the model provider. Ollama provides a local model option. SQLite stores conversation history and local JSON holds appearance settings and preferences.',
        summary:
          'A Windows desktop assistant for local-model chat, conversation history and optional voice input. Development is paused.',
        overview:
          'The PySide6 desktop interface supports conversation navigation, microphone input and appearance settings. Lina remains an alpha, with development on hold.',
      },
      tr: {
        cardSummary:
          'Yerel modellerle çalışan, geliştirmeye ara verdiğim masaüstü asistanı.',
        technicalDetails:
          'Python arayüzü model sağlayıcısından ayrı çalışır. Ollama yerel model seçeneğidir. Konuşma geçmişi SQLite’ta, tema ve kullanıcı tercihleri yerel JSON dosyasında saklanır.',
        summary:
          'Yerel modellerle sohbet, konuşma geçmişi ve isteğe bağlı sesli girdi sunan Windows masaüstü asistanı. Geliştirmeye ara verdim.',
        overview:
          'PySide6 masaüstü arayüzünde konuşmalar arasında geçiş yapabilir, mikrofonla girdi verebilir ve görünümü ayarlayabilirsiniz. Lina geliştirmeye ara verdiğim bir alfa sürümü.',
      },
    },
  },
  {
    id: 'racker',
    storeGallery: rackerStoreImages,
    productFeatures: {
      tr: [
        {
          icon: 'calendar',
          title: 'Program ve planlama',
          description:
            'Antrenman günleri, egzersiz sırası ve kişisel programlar; bağlantı veya QR ile program paylaşımı.',
        },
        {
          icon: 'activity',
          title: 'Antrenman kaydı',
          description:
            'Set, tekrar, çalışma ağırlığı ve dinlenme takibi; süreye dayalı kardiyo ve tamamlanan antrenman özetleri.',
        },
        {
          icon: 'chart',
          title: 'Fiziksel gelişim',
          description:
            'Vücut ağırlığı, hedef ve ölçüm kayıtları; egzersiz geçmişi ve haftalık, aylık, yıllık istatistikler.',
        },
        {
          icon: 'watch',
          title: 'Telefon ve saat',
          description:
            'Wear OS üzerinde aktif antrenman, set ağırlığı/tekrar, set tamamlama ve dinlenme; telefondaki kayıtlarla eşleşme.',
        },
      ],
      en: [
        {
          icon: 'calendar',
          title: 'Programs and planning',
          description:
            'Workout days, exercise order and personal programs, with program sharing through links or QR codes.',
        },
        {
          icon: 'activity',
          title: 'Workout logging',
          description:
            'Sets, reps, working weight and rest tracking, plus timed cardio and completed-workout summaries.',
        },
        {
          icon: 'chart',
          title: 'Physical progress',
          description:
            'Body-weight, goal and measurement records, exercise history and weekly, monthly and yearly statistics.',
        },
        {
          icon: 'watch',
          title: 'Phone and watch',
          description:
            'Active workouts, set weight/reps, set completion and rest on Wear OS, synchronized with phone records.',
        },
      ],
    },
    ...projectImages.racker,
    slug: 'racker',
    title: 'Racker',
    year: 2026,
    timelineOrder: 7,
    status: 'live',
    category: { en: 'Mobile application', tr: 'Mobil uygulama' },
    technologies: [
      'React Native',
      'Expo',
      'TypeScript',
      'Kotlin',
      'Wear OS',
      'SQLite',
      'Jetpack Compose',
      'Wearable Data Layer',
    ],
    visibility: 'private',
    featured: 1,
    documentationUrl: 'https://github.com/ilhanbuilds/Racker-Legal',
    storeUrl:
      'https://play.google.com/store/apps/details?id=com.ilhanki.titanlog',
    translations: {
      en: {
        cardSummary:
          'Offline workout, set and progress tracking for Android and Wear OS.',
        summary:
          'My Android and Wear OS workout journal, published on Google Play. It brings programs, set records and physical progress tracking together.',
        overview:
          'In Racker 1.0.1 you can plan workouts, log sets or timed cardio, and review past performance. Core tracking works offline without an account.',
        technicalDetails:
          'The phone app uses React Native, Expo and TypeScript with SQLite storage for workouts and measurements. The watch app uses Kotlin and Jetpack Compose. The Wearable Data Layer synchronizes active workouts and set state between phone and watch.',
        process:
          'I developed planning, active workout and history screens around everyday use, testing functionality on physical Android and Wear OS devices.',
      },
      tr: {
        cardSummary:
          'Android ve Wear OS için çevrimdışı antrenman, set ve gelişim takibi.',
        summary:
          'Google Play’de yayımladığım Android ve Wear OS antrenman günlüğü. Programları, set kayıtlarını ve fiziksel gelişim takibini bir araya getiriyor.',
        overview:
          'Racker 1.0.1’de antrenman planlar, setleri veya süreye dayalı kardiyoyu kaydeder ve geçmiş performansınızı izlersiniz. Temel takip hesap açmadan ve internet bağlantısı olmadan çalışır.',
        technicalDetails:
          'Telefonda React Native, Expo ve TypeScript arayüzü antrenman ve ölçümleri SQLite’ta saklar. Saatte Kotlin ve Jetpack Compose kullanılır. Wearable Data Layer, aktif antrenman ve set durumunu telefonla saat arasında eşler.',
        process:
          'Planlama, aktif antrenman ve geçmiş ekranlarını günlük kullanım etrafında geliştirdim. İşlevleri fiziksel Android ve Wear OS cihazlarında test ettim.',
      },
    },
  },
  {
    id: 'bilekten',
    ...projectImages.bilekten,
    slug: 'bilekten',
    title: 'Bilekten',
    year: 2026,
    timelineOrder: 8,
    category: { en: 'Android & Wear OS', tr: 'Android ve Wear OS' },
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Wear OS',
      'Wearable Data Layer',
      'DataStore',
    ],
    visibility: 'private',
    status: 'on-hold',
    translations: {
      en: {
        cardSummary:
          'Phone controls from a watch; unpublished and currently paused.',
        summary:
          'An unpublished Android project bringing phone media, volume and app controls to a Wear OS watch. Development is paused, with plans to return to it.',
        overview:
          'Control media and volume from the watch, open favorite apps through shortcuts, or send a camera request to a supported phone. The Android companion reports the command status back to the watch.',
        technicalDetails:
          'Kotlin and Jetpack Compose clients exchange shared command and state models through the Wearable Data Layer. DataStore keeps preferences. Availability depends on Android permissions, the active media session, the target app and the connected device.',
      },
      tr: {
        cardSummary:
          'Saatten telefon kontrolleri; yayınlanmamış ve geliştirmeye ara verilmiş proje.',
        summary:
          'Telefonun medya, ses ve uygulama kontrollerini Wear OS saatine taşıyan, yayınlanmamış Android projesi. Geliştirmeye ara verdim; ileride devam etmeyi planlıyorum.',
        overview:
          'Saatten medya oynatmayı ve sesi yönetebilir, favori uygulamalara kısayolla ulaşabilir veya desteklenen telefona kamera isteği gönderebilirsiniz. Android uygulaması komutun durumunu saate bildirir.',
        technicalDetails:
          'Kotlin ve Jetpack Compose istemcileri Wearable Data Layer üzerinden ortak komut ve durum modelleriyle haberleşir. Kullanıcı tercihleri DataStore’da tutulur. İşlemler Android izinlerine, etkin medya oturumuna, hedef uygulamaya ve bağlı cihaza göre değişir.',
      },
    },
  },
  {
    ...projectImages.deepfake,
    id: 'deepfake-detection',
    slug: 'deepfake-detection',
    title: 'Deepfake Detection',
    year: 2026,
    timelineOrder: 9,
    category: { en: 'Academic project', tr: 'Akademik proje' },
    technologies: [
      'Python',
      'PyTorch',
      'EfficientNet',
      'RetinaFace',
      'Grad-CAM',
    ],
    visibility: 'public',
    collaboration: 'team',
    repositoryUrl: 'https://github.com/ilhanbuilds/deepfake-image-detection',
    translations: {
      en: {
        cardSummary:
          'An academic team project examining face manipulation in images and videos.',
        technicalDetails:
          'The photo model’s Grad-CAM heat map highlights regions that contributed to its decision. It does not trace an exact manipulation mask. The video pipeline selects faces with RetinaFace and requires CUDA.',
        summary:
          'An academic team project using deep learning to examine face manipulation in images and videos.',
        overview:
          'We built a local prototype with separate models for photos and video frames. Each pipeline was evaluated on its own test set.',
      },
      tr: {
        cardSummary:
          'Fotoğraf ve videolardaki yüz manipülasyonlarını inceleyen akademik ekip projesi.',
        technicalDetails:
          'Fotoğraf modelinin Grad-CAM ısı haritası kararda öne çıkan bölgeleri gösterir. Kesin bir manipülasyon maskesi üretmez. Video hattı yüzleri RetinaFace ile seçer ve CUDA gerektirir.',
        summary:
          'Fotoğraf ve videolardaki yüz manipülasyonlarını incelemek için geliştirdiğimiz derin öğrenme tabanlı akademik ekip projesi.',
        overview:
          'Fotoğrafları ve video karelerini ayrı modellerle değerlendiren yerel bir ekip prototipi geliştirdik. Her hattı kendi test kümesinde değerlendirdik.',
      },
    },
  },
  {
    id: 'secureface',
    ...projectImages.secureface,
    slug: 'secureface',
    title: 'SecureFace',
    year: 2026,
    timelineOrder: 10,
    category: {
      en: 'Research & development',
      tr: 'Araştırma ve geliştirme',
    },
    technologies: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'OpenCV',
      'FFmpeg',
      'AES-GCM',
      'Argon2id',
    ],
    visibility: 'private',
    collaboration: 'team',
    status: 'in-development',
    featured: 3,
    translations: {
      en: {
        cardSummary:
          'Ongoing team research into face blurring and encrypted video archives.',
        technicalDetails:
          'The React and TypeScript workspace connects to a local Python/FastAPI service. OpenCV YuNet handles face detection, FFmpeg processes video and SQLite stores local records. AES-GCM encrypts packages, and the password flow uses Argon2id. Live-stream integration remains a research topic.',
        summary:
          'A local team prototype for blurring face regions in video, encrypted archiving and key-authorized restoration.',
        overview:
          'After importing a video, users review face detections by person and approve the regions to protect. Selected faces are blurred and their original regions are stored in a separate encrypted package. Authorized users can open the package and restore selected regions.',
      },
      tr: {
        cardSummary:
          'Yüz bulanıklaştırma ve şifreli arşivleme üzerine devam eden ekip araştırması.',
        technicalDetails:
          'React ve TypeScript çalışma alanı yerel Python/FastAPI servisine bağlanır. OpenCV YuNet yüz tespitinde, FFmpeg video işlemede ve SQLite yerel kayıtlarda kullanılır. Paketler AES-GCM ile şifrelenir, parola akışında Argon2id kullanılır. Canlı yayın entegrasyonu araştırma aşamasında.',
        summary:
          'Videolardaki yüz bölgelerini bulanıklaştırma, şifreli arşivleme ve anahtarla yetkili geri yükleme üzerine geliştirdiğimiz yerel ekip prototipi.',
        overview:
          'Video içe aktarıldıktan sonra yüz tespitleri kişi bazında incelenir ve korunacak bölgeler onaylanır. Seçilen yüzler bulanıklaştırılır, özgün bölgeler ayrı bir şifreli pakete alınır. Paket yetkili olarak açıldığında seçili bölgeler geri yüklenebilir.',
      },
    },
  },
  {
    id: 'rubikrl',
    ...projectImages.rubikrl,
    slug: 'kupcoz',
    title: 'KüpÇöz',
    year: 2026,
    timelineOrder: 11,
    category: {
      tr: 'Etkileşimli 3B web uygulaması',
      en: 'Interactive 3D web application',
    },
    technologies: [
      'React',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'Web Workers',
      'Vite',
    ],
    visibility: 'private',
    demoUrl: 'https://ilhanbuilds.github.io/KupCoz/',
    status: 'live',
    featured: 2,
    translations: {
      tr: {
        cardSummary:
          'Tarayıcıda döndürmeli bulmacaları denemek, çözmek ve öğrenmek için geliştirdiğim 3B stüdyo.',
        summary:
          'KüpÇöz, 50 döndürmeli bulmacayı tarayıcıda etkileşimli olarak inceleyebildiğim bir stüdyo. Kullanıcı bir model seçip hamle yapabiliyor, kendi küpünün renklerini girebiliyor veya çözümü adım adım izleyebiliyor.',
        overview:
          'Bir model seçip katmanları 3B sahnede çevirebilir, çözümü adım adım oynatabilir ya da rehberle ilerleyebilirsiniz. Uygun modellerde fiziksel bulmacanızın renklerini girip kendi durumunuzdan başlayabilirsiniz.',
        process:
          'Projeye RubikRL adıyla 3×3 küp üzerinde Double DQN deneyleriyle başladım. Python, NumPy, PyTorch ve FastAPI araştırma araçlarında yer alır. Stüdyodaki Adaptive V2 ayrı bir çözücüdür. Double DQN deneyleri genel 3×3 çözümünü göstermedi.',
        technicalDetails:
          'React ve TypeScript arayüzü, Three.js ve React Three Fiber ile 3B sahneyi yönetir. Çözücüler Web Workers içinde çalışır, bulmaca motoru hamlelerin ilgili mekanizmaya uygunluğunu denetler. Vite ile derlenen uygulama GitHub Pages’te sunulur.',
      },
      en: {
        cardSummary:
          'A browser-based 3D studio I built for exploring, solving, and learning twisty puzzles.',
        summary:
          'KüpÇöz brings 50 twisty puzzles into an interactive browser studio. Users can select a model and make moves, enter the colors of a physical cube, or follow a solution one move at a time.',
        overview:
          'Choose a model, turn its layers in 3D, replay a solution or work through a guide. On supported models you can enter a physical puzzle’s colors and start from that state.',
        process:
          'I started the project as RubikRL with Double DQN experiments on the 3×3. The research tools use Python, NumPy, PyTorch and FastAPI. The studio’s Adaptive V2 is a separate solver. The Double DQN experiments did not establish general 3×3 solving.',
        technicalDetails:
          'React and TypeScript drive the interface, with Three.js and React Three Fiber rendering the scene. Web Workers run the solvers, and the puzzle engine checks moves against each mechanism’s rules. Vite builds the application for GitHub Pages.',
      },
    },
  },
  ...researchProjects,
];

export const timeline = [...projects].sort(
  (a, b) => b.timelineOrder - a.timelineOrder,
);
export const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.featured! - b.featured!);
