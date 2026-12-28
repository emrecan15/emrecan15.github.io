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
  ["Academic project", "Akademik proje"],
];
type Pair = [string, string];
export interface Project {
  slug: string;
  name: string;
  repo?: string;
  category: 0 | 1 | 2;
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
    category: 0,
    status: ["In development", "Geliştiriliyor"],
    title: [
      "Planning software projects with AI coding agents",
      "Yapay zekâ ajanlarıyla yazılım projesi planlama",
    ],
    summary: [
      "My Computer Engineering graduation project explores how to turn software requirements into a dependency-aware plan for AI coding agents.",
      "Bilgisayar mühendisliği bitirme projemde yazılım gereksinimlerini kodlama ajanları için görev bağımlılıklarını gözeten bir plana dönüştürmeyi araştırıyorum.",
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
        "Analyze the requirements and outline the architecture before writing individual tasks.",
        "Tek tek görevleri yazmadan önce gereksinimleri analiz etmek ve mimariyi belirlemek.",
      ],
      [
        "Break the work into tasks and map which ones depend on earlier decisions.",
        "İşi görevlere ayırmak ve hangi görevlerin önceki kararlara bağlı olduğunu belirlemek.",
      ],
      [
        "Generate a focused prompt for each task, including the context it needs.",
        "Her görevin ihtiyaç duyduğu bağlamı içeren ayrı bir istem hazırlamak.",
      ],
      [
        "Validate the plan and review the order of work in a visual dependency graph.",
        "Planı doğrulamak ve çalışma sırasını görsel bir bağımlılık grafiğinde incelemek.",
      ],
    ],
    images: [],
    setup: [],
  },
  {
    slug: "moviva",
    name: "Moviva",
    category: 0,
    stack: [
      "Java 17",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "Next.js",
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
        "Search TMDB and add a note about why a film is worth watching.",
        "TMDB’de film arayın ve izlemeye değer bulduğunuz yönlerini yazın.",
      ],
      [
        "Browse by genre, vote on films and build lists with total running times.",
        "Türe göre gezinin, oy verin ve toplam süreyi gösteren listeler oluşturun.",
      ],
      [
        "The Turkish Next.js interface calls a stateless REST API built with Java 17 and Spring Boot.",
        "Türkçe Next.js arayüzü, Java 17 ve Spring Boot ile geliştirilen durum tutmayan REST API’ye bağlanır.",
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
      ["home", "Moviva home page", "Moviva ana sayfası"],
      ["movie-details", "Film synopsis, voting and list controls", "Film özeti, oylama ve liste seçenekleri"],
      ["movie-details2", "Recommendation note and comments", "Öneri yazısı ve yorumlar"],
      ["recommend", "Searching TMDB for a film", "TMDB üzerinden film arama"],
      ["recommend2", "Adding a personal recommendation", "Kişisel öneri ekleme"],
      ["list", "Personal collection with total runtime", "Toplam süreyi gösteren kişisel liste"],
    ],
    repo: "moviva",
  },
  {
    slug: "penflow",
    name: "PenFlow",
    category: 1,
    stack: ["C#", ".NET 10", "WPF", "Windows Ink"],
    title: ["Screen annotation software for Windows", "Windows için ekran çizim aracı"],
    summary: [
      "A native Windows app for drawing over your screen with a mouse or pressure-sensitive graphics tablet.",
      "Fare veya basınca duyarlı grafik tabletle ekran üzerine çizim yapabileceğiniz bir Windows uygulaması.",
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
        "To build from source, install the .NET 10 SDK and clone the repository.",
        "Kaynaktan derlemek için .NET 10 SDK’yı yükleyin ve depoyu klonlayın.",
      ],
      [
        "Run dotnet run --project src/penflow -c Release from the project root. Enable Windows Ink in your tablet driver for pressure sensitivity.",
        "Kök dizinde dotnet run --project src/penflow -c Release komutunu çalıştırın. Basınç duyarlılığı için tablet sürücüsünden Windows Ink’i açın.",
      ],
      [
        "Press Alt + Shift + D to toggle drawing. Customize shortcuts in Settings.",
        "Alt + Shift + D ile çizim moduna geçin. Kısayolları ayarlardan değiştirebilirsiniz.",
      ],
    ],
    images: [
      ["tablet", "PenFlow cursor and pressure curve settings", "PenFlow imleç ve basınç eğrisi ayarları"],
      ["pen", "Pen colors and stroke controls", "Kalem renkleri ve çizgi ayarları"],
      ["toolbar", "Drawing toolbar", "Çizim araç çubuğu"],
      ["settings3", "Shape recognition and presentation controls", "Şekil tanıma ve sunum ayarları"],
      ["settings4", "Drawing mode and tool shortcuts", "Çizim modu ve araç kısayolları"],
      ["settings1", "Theme and toolbar preferences", "Tema ve araç çubuğu tercihleri"],
      ["settings0", "Startup and language preferences", "Başlangıç ve dil tercihleri"],
    ],
    repo: "penflow",
  },
  {
    slug: "notestudio",
    name: "NoteStudio",
    category: 1,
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
    images: [],
    setup: [],
  },
  {
    slug: "car-rental",
    name: "Car Rental Automation",
    category: 2,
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
        "Vehicle and customer forms manage the records stored in SQL Server. A separate administration screen handles user accounts.",
        "Araç ve müşteri formları SQL Server’daki kayıtları yönetir. Kullanıcı hesapları için ayrı bir yönetim ekranı bulunur.",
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
    category: 1,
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
    category: 1,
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
    images: [],
  },
];
export const pages = ["", "about", "projects", "software", "certificates", "contact"];
export const routes = [...pages, ...projects.map((p) => p.slug)];
export const pathFor = (slug: string, tr: boolean) => (tr ? "/tr/" : "/") + (slug ? slug + "/" : "");
export const source = (p: Project) => (p.repo ? github + "/" + p.repo : undefined);
export const software = projects.filter((p) => p.category === 1 && p.repo);
export interface Certificate {
  title: Pair;
  issuer: string;
  logo: string;
  date: string;
  preview: string;
  verification: string;
  category: Pair;
}
export const certificates: Certificate[] = [];
