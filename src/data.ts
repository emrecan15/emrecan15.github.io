export const github = "https://github.com/emrecan15";
export const linkedin = "https://www.linkedin.com/in/emrecn";
export const role = ["Java & Full-Stack Developer", "Java & Full-Stack Geliştirici"];
export const intro = [
  "I develop backend systems with Java and Spring Boot, full-stack web applications, and open-source desktop software.",
  "Java ve Spring Boot ile backend sistemleri, full-stack web uygulamaları ve açık kaynaklı masaüstü yazılımları geliştiriyorum.",
];
export const categories = [
  ["Java & Full-Stack", "Java ve Full-Stack"],
  ["Desktop software", "Masaüstü yazılımları"],
  ["Academic Projects", "Akademik Projeler"],
];
type Pair = [string, string];
type Category = 0 | 1 | 2;
export interface Project {
  slug: string;
  name: string;
  repo?: string;
  storeUrl?: string;
  categories: [Category, ...Category[]];
  icon?: string;
  stack: string[];
  summary: Pair;
  features: Pair[];
  system?: string;
  status?: Pair;
  setup: Pair[];
  images: [string, string, string][];
  license?: string;
  title: Pair;
}
export const projects: Project[] = [
  {
    slug: "nodeglide",
    name: "NodeGlide",
    categories: [0, 2],
    status: ["In development", "Geliştiriliyor"],
    title: [
      "Planning software projects with AI coding agents",
      "Yapay zekâ ajanlarıyla yazılım projesi planlama",
    ],
    summary: [
      "NodeGlide turns a project idea into a visual task graph for AI coding agents. It shows what can start now, what’s blocked and which changes have merged on GitHub.",
      "NodeGlide, yazılım projelerini yapay zekâ ajanlarının üstlenebileceği görevlere ayırır. Görev grafiğinde hangi işlerin paralel ilerleyebileceğini, GitHub etkinliklerinde ise hangi değişikliklerin birleştirildiğini görebilirsiniz.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Next.js",
      "Spring Data JPA",
      "Flyway",
      "React",
      "TypeScript",
      "React Flow",
      "Docker Compose",
      "Ollama",
      "OpenAI-compatible API",
    ],
    features: [
      [
        "Describe the project, its users and constraints. Review the requirements and the proposed architecture before generating tasks.",
        "Projeyi, kullanıcıları ve kısıtları tanımlayın. Görevleri oluşturmadan önce gereksinimleri ve mimari önerisini inceleyin.",
      ],
      [
        "Break the design into tasks. Connect each task to its prerequisites so independent branches of work are visible.",
        "Tasarımı görevlere ayırın. Her görevi ön koşullarına bağlayarak birbirinden bağımsız ilerleyebilecek işleri görün.",
      ],
      [
        "Review the prompt for each coding agent alongside its task. Validate the plan before approving work.",
        "Her görev için hazırlanan istemi ilgili görevle birlikte inceleyin. Çalışmaya onay vermeden önce planı doğrulayın.",
      ],
      [
        "Follow execution and review separately. Opening a pull request starts review. A verified merge is a separate event.",
        "Uygulama ve inceleme aşamalarını ayrı ayrı izleyin. Birleştirme isteği açıldığında inceleme başlar. Değişikliğin hedef dala alındığı ayrıca doğrulanır.",
      ],
    ],
    images: [
      [
        "nodeglide-1",
        "Task graph showing prerequisites and blocked work",
        "Ön koşulları ve bekleyen işleri gösteren görev grafiği",
      ],
      [
        "nodeglide-2",
        "Planning Studio with the six stages from idea to validation",
        "Proje fikrinden doğrulamaya altı adımlı planlama ekranı",
      ],
      [
        "nodeglide-3",
        "GitHub activity with pending reviews and verified merges",
        "GitHub’da inceleme bekleyen ve birleştirilen değişiklikler",
      ],
      ["nodeglide-4", "Project Hub with active and draft projects", "Aktif projeler ve taslaklar"],
      [
        "nodeglide-5",
        "Local runners and their connection status",
        "Yerel çalıştırıcıların bağlantı durumları",
      ],
    ],
    setup: [],
  },
  {
    slug: "moviva",
    name: "Moviva",
    status: ["Offline · In development", "Yayında değil · Geliştiriliyor"],
    categories: [0],
    stack: [
      "Java 17",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "JWT",
      "TMDB",
      "Docker Compose",
      "JUnit 5",
      "Mockito",
    ],
    title: ["Movie discovery with Spring Boot", "Spring Boot ile film keşfi"],
    summary: [
      "A community for discovering films through personal recommendations, reviews and curated lists.",
      "Kişisel öneriler, yorumlar ve seçkilerle yeni filmler keşfedebileceğiniz bir topluluk.",
    ],
    features: [
      [
        "Browse recent recommendations or the most liked films, narrow the results by genre, or search the community catalog by title.",
        "Son önerilere veya en çok beğenilen filmlere göz atın. Sonuçları türe göre süzün ya da katalogda film adıyla arama yapın.",
      ],
      [
        "Find a film on TMDB and explain why you recommend it. You can revise your note later. Moviva checks for duplicate entries.",
        "TMDB’de filmi bulun ve neden önerdiğinizi yazın. Önerinizi sonradan düzenleyebilirsiniz. Moviva aynı filmin tekrar eklenmesini önler.",
      ],
      [
        "Read the original recommendation alongside the synopsis and credits. Add your own review in the comments and flag spoilers for other readers.",
        "Öneriyi film özeti ve oyuncu bilgileriyle birlikte okuyun. Kendi değerlendirmenizi yorumlara ekleyin ve olay örgüsünü açığa çıkaran yorumları işaretleyin.",
      ],
      [
        "Like or dislike a film, then change or undo your vote. Save films to public or private lists and see each list’s total runtime and average rating.",
        "Filmleri oylayın, oyunuzu değiştirin veya geri alın. Filmleri herkese açık ya da özel listelere kaydedip toplam süreyi ve ortalama puanı görün.",
      ],
    ],
    system: "Docker Compose · TMDB API",
    setup: [
      [
        "Clone the repository. Copy the example environment files in the root and frontend directories to .env in each directory.",
        "Depoyu klonlayın. Kök ve frontend dizinlerindeki örnek ortam dosyalarını aynı dizinlerde .env olarak kopyalayın.",
      ],
      [
        "Set the TMDB key, database and JWT settings as documented before building. Run docker compose up -d --build.",
        "Derlemeden önce TMDB anahtarını, veritabanı ve JWT ayarlarını kılavuza göre girin. docker compose up -d --build komutunu çalıştırın.",
      ],
      [
        "Open localhost:3000 and choose a genre to browse recommendations.",
        "localhost:3000 adresinden bir tür seçerek önerilere göz atın.",
      ],
    ],
    images: [
      ["movies", "Moviva action films and genre filters", "Moviva aksiyon filmleri ve tür filtreleri"],
      [
        "home",
        "Home page with the latest community recommendations",
        "Ana sayfada topluluğun son film önerileri",
      ],
      ["movie-details", "Film synopsis, voting and list controls", "Film özeti, oylama ve liste seçenekleri"],
      ["movie-details2", "Recommendation note and comments", "Öneri yazısı ve yorumlar"],
      [
        "recommend",
        "TMDB search results with previously recommended titles marked",
        "TMDB sonuçlarında daha önce önerilmiş filmler",
      ],
      ["recommend2", "Writing a recommendation for The Batman", "The Batman için öneri yazma ekranı"],
      ["list", "Personal collection with total runtime", "Toplam süreyi gösteren kişisel liste"],
    ],
    repo: "moviva",
  },
  {
    slug: "penartis",
    name: "Penartis",
    icon: "/penartis/logo.png",
    categories: [1],
    storeUrl: "https://apps.microsoft.com/detail/9p8wnpmg1zb7",
    stack: ["C#", ".NET 10", "WPF", "Windows Ink"],
    title: ["Screen annotation software for Windows", "Windows için ekran çizim aracı"],
    summary: [
      "Draw over your screen with a mouse or pressure-sensitive graphics tablet. This Windows desktop app is now available on the Microsoft Store.",
      "Fare veya basınca duyarlı grafik tabletle ekran üzerine çizin. Bu Windows masaüstü uygulaması artık Microsoft Store’da.",
    ],
    features: [
      [
        "Draw with a pen, highlight text, hold a stroke to form a shape or use the lasso to move annotations.",
        "Kalemle çizin, metni vurgulayın, şekil oluşturmak için çizgiyi basılı tutun veya kementle çizimleri taşıyın.",
      ],
      [
        "Tune pen pressure on a test pad and choose a crosshair or your own cursor.",
        "Test alanında kalem basıncını ayarlayın ve artı işaretini ya da kendi imlecinizi seçin.",
      ],
      [
        "Switch between the desktop and a whiteboard or blackboard. Each keeps its own undo history.",
        "Masaüstü, beyaz tahta ve kara tahta arasında geçiş yapın. Her birinin geri alma geçmişi ayrıdır.",
      ],
      [
        "Guide a presentation with a spotlight, laser pointer or fading ink. Save annotations as a PNG before exiting.",
        "Sunumda spot ışığı, lazer işaretçi veya kaybolan mürekkep kullanın. Çıkmadan önce çizimleri PNG olarak kaydedin.",
      ],
      [
        "Change the keyboard shortcuts, toolbar position and pen presets to suit your workflow.",
        "Klavye kısayollarını, araç çubuğunun konumunu ve kalem ön ayarlarını değiştirebilirsiniz.",
      ],
    ],
    system: "Windows 10 / 11 · x64",
    setup: [
      [
        "Press Alt + Shift + D to draw. Press Alt + Shift + M to return to mouse mode.",
        "Çizmek için Alt + Shift + D, fare moduna dönmek için Alt + Shift + M tuşlarına basın.",
      ],
      [
        "For pen pressure, enable Windows Ink in your tablet driver. Adjust the curve in Settings → Pen & tablet.",
        "Kalem basıncı için tablet sürücünüzden Windows Ink’i etkinleştirin. Ayarlar bölümünde kalem basınç eğrisini düzenleyin.",
      ],
      [
        "Save your work as a PNG before exiting from the tray. The unsigned installer may trigger a Windows SmartScreen warning.",
        "Bildirim alanından çıkmadan önce çalışmanızı PNG olarak kaydedin. İmzasız yükleyici Windows SmartScreen uyarısı verebilir.",
      ],
    ],
    images: [
      ["penartis/01-annotate", "Draw and highlight on slides", "Slaytlarda çizim ve vurgulama"],
      ["penartis/02-shapes", "Hold to turn strokes into shapes", "Basılı tutarak şekil oluşturma"],
      ["penartis/03-lasso", "Move a selection with the lasso", "Kementle seçimi taşıma"],
      ["penartis/04-spotlight", "Spotlight on a chart", "Grafikte spot ışığı"],
      ["penartis/05-whiteboard", "Sketch a process on the whiteboard", "Beyaz tahtada süreç şeması"],
      ["penartis/06-blackboard", "Explain an orbit on the blackboard", "Kara tahtada yörünge çizimi"],
      ["penartis/07-appearance", "Custom accent colors", "Özel vurgu renkleri"],
      ["penartis/08-pen-tablet", "Pen pressure curve and test pad", "Kalem basınç eğrisi ve test alanı"],
    ],
    repo: "penartis",
  },
  {
    slug: "notestudio",
    name: "NoteStudio",
    categories: [1],
    title: ["PDF annotation and handwritten notes", "PDF üzerinde not alma ve el yazısı"],
    summary: [
      "A Windows workspace for annotating PDFs, writing by hand and organizing documents offline.",
      "PDF’lere açıklama eklemek, el yazısıyla not almak ve belgeleri çevrimdışı düzenlemek için bir Windows uygulaması.",
    ],
    stack: ["C#", ".NET", "WPF", "PDF", "SQLite"],
    system: "Windows",
    features: [
      [
        "Use a stylus to write directly on a PDF and keep notes with the material you are reading.",
        "Kalemle doğrudan PDF üzerine yazın ve notlarınızı okuduğunuz belgeyle birlikte tutun.",
      ],
      [
        "The WPF desktop interface combines PDF processing and document management with local SQLite storage.",
        "WPF arayüzü, PDF işleme ve belge yönetimini yerel SQLite depolamasıyla bir araya getirir.",
      ],
    ],
    images: [
      [
        "notestudio-1",
        "Pen annotation on a Spring Boot lecture note",
        "Spring Boot ders notunda kalemle işaretleme",
      ],
      ["notestudio-2", "PDF reader with page thumbnails", "Sayfa küçük resimleriyle PDF okuma görünümü"],
      ["notestudio-3", "Highlighting text on the second page", "İkinci sayfada metin vurgulama"],
      ["notestudio-4", "Dark theme with the sidebar hidden", "Kenar çubuğu kapalıyken koyu tema"],
      [
        "notestudio-5",
        "Fit to width with the lasso tool selected",
        "Kement aracı seçiliyken genişliğe sığdırılan belge",
      ],
    ],
    setup: [],
  },
  {
    slug: "car-rental",
    name: "Car Rental Automation",
    categories: [2],
    repo: "car-rental-management-system",
    status: ["Completed", "Tamamlandı"],
    title: ["Car rental management with Windows Forms", "Windows Forms ile araç kiralama yönetimi"],
    summary: [
      "My associate degree graduation project brought rentals, returns and customer records into a single Windows Forms application.",
      "Ön lisans bitirme projemde kiralama, araç teslimi ve müşteri kayıtlarını tek bir Windows Forms uygulamasında topladım.",
    ],
    system: "Windows · .NET Framework 4.7.2 · SQL Server",
    stack: ["C#", "Windows Forms", "Microsoft SQL Server", ".NET Framework 4.7.2"],
    features: [
      [
        "Staff can view available vehicles, enter a rental and process the return on separate screens.",
        "Personel uygun araçları görüntüleyebilir, kiralama kaydı açabilir ve ayrı bir ekrandan teslim alabilir.",
      ],
      [
        "I used SQL Server stored procedures to record returns, damage charges and penalties. Separate forms manage vehicles and customer records.",
        "Araç teslimlerini, hasar bedellerini ve cezaları kaydetmek için SQL Server saklı yordamlarını kullandım. Araç ve müşteri kayıtları ayrı formlardan yönetiliyor.",
      ],
      [
        "This was my introduction to connecting a desktop interface to a relational database and organizing forms around a business process.",
        "Bu projeyle masaüstü arayüzünü ilişkisel veritabanına bağlamayı ve formları bir iş sürecine göre düzenlemeyi öğrendim.",
      ],
    ],
    images: [
      ["rental", "Vehicle selection and rental dates", "Araç seçimi ve kiralama tarihleri"],
      ["vehicle-management", "Vehicle inventory and editing", "Araç envanteri ve düzenleme"],
      ["vehicle-return", "Vehicle return form", "Araç teslim formu"],
      [
        "customer-management",
        "Customer form with personal records concealed",
        "Kişisel kayıtları gizlenmiş müşteri formu",
      ],
      ["login", "Account sign-in screen", "Hesap giriş ekranı"],
    ],
    setup: [],
  },
  {
    slug: "smart-brightness",
    name: "Smart Brightness",
    icon: "/smart-brightness.webp",
    categories: [1],
    stack: ["C#", ".NET 10", "WPF"],
    license: "MIT",
    title: ["Screen dimmer for Windows", "Windows ekran karartma aracı"],
    summary: [
      "Dim individual Windows displays below their hardware brightness limit from the system tray.",
      "Windows sistem tepsisinden her ekranı donanımın izin verdiği alt sınırın ötesinde karartın.",
    ],
    features: [
      [
        "Adjust each display from 10% to 100% or link their sliders together.",
        "Her ekranı %10 ile %100 arasında ayarlayın veya kaydırıcıları birbirine bağlayın.",
      ],
      [
        "A transparent overlay lets clicks pass through and leaves monitor settings unchanged.",
        "Tıklamaları geçiren saydam katman monitör ayarlarını değiştirmez.",
      ],
      [
        "Right-click the tray icon to pause dimming or restore all displays to 100%.",
        "Karartmayı duraklatmak veya ekranları %100’e döndürmek için tepsi simgesine sağ tıklayın.",
      ],
    ],
    system: "Windows 10 / 11 · x64",
    setup: [
      [
        "Exit any running copy. Run the installer or extract the portable ZIP and open SmartBrightness.exe.",
        "Çalışan sürümü kapatın. Yükleyiciyi çalıştırın veya taşınabilir ZIP dosyasını çıkarıp SmartBrightness.exe dosyasını açın.",
      ],
      [
        "Click the tray icon to adjust brightness. Press Escape to close the panel.",
        "Parlaklığı ayarlamak için tepsi simgesine tıklayın. Paneli Escape ile kapatın.",
      ],
    ],
    images: [
      ["flyout", "Display brightness slider in the tray panel", "Tepsi panelinde ekran parlaklığı ayarı"],
      ["shortcuts", "Brightness keyboard shortcuts", "Parlaklık klavye kısayolları"],
    ],
    repo: "smart-brightness",
  },
  {
    slug: "studyflow",
    name: "StudyFlow",
    categories: [1],
    status: ["In development", "Geliştiriliyor"],
    title: ["Study planning for Windows", "Windows için çalışma planlayıcı"],
    summary: [
      "A study planner that brings subjects, recurring routines and a calendar together on Windows.",
      "Dersleri, düzenli çalışma rutinlerini ve takvimi bir araya getiren Windows çalışma planlayıcısı.",
    ],
    stack: ["C#", "WPF", "SQLite", "Entity Framework Core"],
    system: "Windows",
    features: [
      [
        "Organize study time by subject and set up routines for recurring work.",
        "Çalışma sürenizi derslere ayırıp tekrarlayan işler için rutinler oluşturun.",
      ],
      [
        "Use the calendar to see how your study sessions fit together.",
        "Çalışma oturumlarının dağılımını takvim üzerinden inceleyin.",
      ],
      [
        "The WPF application uses Entity Framework Core to work with a local SQLite database.",
        "WPF uygulaması yerel SQLite veritabanına Entity Framework Core ile erişir.",
      ],
    ],
    setup: [],
    images: [
      [
        "studyflow-1",
        "Today’s plan with study time and remaining activities",
        "Günün çalışma süresi ve kalan etkinlikler",
      ],
      ["studyflow-2", "Monthly calendar and the selected day’s plan", "Aylık takvim ve seçilen günün planı"],
      ["studyflow-3", "Subject list and activity durations", "Dersler ve etkinlik süreleri"],
      [
        "studyflow-4",
        "Weekly study routine and daily time allocation",
        "Haftalık çalışma rutini ve günlük süreler",
      ],
      ["studyflow-5", "Language, appearance and calendar preferences", "Dil, görünüm ve takvim tercihleri"],
    ],
  },
];
export const pages = ["", "about", "projects", "software", "certificates", "contact"];
export const routes = [...pages, "penartis/privacy", ...projects.map((p) => p.slug)];
export const pathFor = (slug: string, tr: boolean) => (tr ? "/tr/" : "/") + (slug ? slug + "/" : "");
export const source = (p: Project) => (p.repo ? github + "/" + p.repo : undefined);
export const software = projects.filter((p) => p.categories.includes(1) && p.repo);
export interface Certificate {
  title: Pair;
  issuer: string;
  logo?: string;
  date: string;
  preview: string;
  verification: string;
  category: Pair;
}
export const certificates: Certificate[] = [
  {
    title: ["Introduction to Cybersecurity", "Siber Güvenliğe Giriş"],
    issuer: "Cisco Networking Academy",
    date: "2026-12-04",
    category: ["Cybersecurity", "Siber güvenlik"],
    verification: "https://www.netacad.com/recognitions/verify/57d02ca9-43fd-4576-b4e3-2cca5e0b86e6",
    preview: "/certificate-cybersecurity.webp",
  },
  {
    title: ["Getting Started with Cisco Packet Tracer", "Cisco Packet Tracer’a Başlangıç"],
    issuer: "Cisco Networking Academy",
    date: "2026-11-22",
    category: ["Networking", "Ağ teknolojileri"],
    verification: "https://www.netacad.com/recognitions/verify/7f2e76b8-f77e-42f6-ad32-f8ed749121a7",
    preview: "/certificate-packet-tracer.webp",
  },
  {
    title: ["JavaScript Fundamentals", "JavaScript Temelleri"],
    issuer: "BTK Akademi",
    date: "2025-11-19",
    category: ["Web development", "Web geliştirme"],
    verification: "https://www.btkakademi.gov.tr/portal/c/XV1hWZx8zP",
    preview: "/certificate-javascript.webp",
  },
  {
    title: ["Advanced Java", "İleri Seviye Java"],
    issuer: "BTK Akademi",
    date: "2025-10-04",
    category: ["Java", "Java"],
    verification: "https://www.btkakademi.gov.tr/portal/c/7rptZm1mvJ",
    preview: "/certificate-advanced-java.webp",
  },
  {
    title: ["Introduction to Java Programming", "JAVA ile Programlamaya Giriş"],
    issuer: "BTK Akademi",
    date: "2022-07-26",
    category: ["Java", "Java"],
    verification: "https://www.btkakademi.gov.tr/portal/c/wmlFJyrJVv",
    preview: "/certificate-intro-java.webp",
  },
];
