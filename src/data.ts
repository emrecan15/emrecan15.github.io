export const github = "https://github.com/emrecan15";
export const categories = [
  ["Backend & full-stack", "Backend ve full-stack"],
  ["Desktop apps", "Masaüstü"],
  ["AI & developer tools", "Yapay zekâ ve geliştirici araçları"],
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
  system: string;
  setup: Pair[];
  images: [string, string, string][];
  license?: string;
  title: Pair;
}
export const projects: Project[] = [
  {
    slug: "moviva",
    name: "Moviva",
    category: 0,
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Next.js"],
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
        "A stateless Java REST API serves a Turkish Next.js interface, with JWT authentication, PostgreSQL and Redis.",
        "Durum tutmayan Java REST API, JWT kimlik doğrulaması, PostgreSQL ve Redis ile Türkçe Next.js arayüzüne veri sağlar.",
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
    ],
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
    ],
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
  },
  {
    slug: "smart-home",
    repo: "smart-home-project-with-arduino",
    name: "Arduino Smart Home",
    category: 2,
    stack: ["Python", "Arduino", "MySQL", "Streamlit"],
    title: ["Sensor data and machine learning", "Sensör verileri ve makine öğrenmesi"],
    summary: [
      "An educational prototype that classifies sensor readings with a Random Forest model.",
      "Sensör verilerini Random Forest modeliyle sınıflandıran bir eğitim prototipi.",
    ],
    features: [
      [
        "Log Arduino events in MySQL through a Python serial bridge.",
        "Python seri bağlantısıyla Arduino olaylarını MySQL’e kaydeder.",
      ],
      [
        "Explore readings and predicted risks in Streamlit. This prototype is for learning only.",
        "Streamlit ile ölçümleri ve tahminleri inceleyin. Bu prototip yalnızca eğitim amaçlıdır.",
      ],
    ],
    system: "Arduino Mega · Python 3 · MySQL",
    setup: [
      [
        "Follow the repository wiring guide and import the reviewed SQL export into an empty database.",
        "Depodaki bağlantı talimatlarını izleyin ve SQL dosyasını inceleyip boş bir veritabanına aktarın.",
      ],
      [
        "Install the listed dependencies, configure your serial port and local database, then upload the sketch.",
        "Bağımlılıkları yükleyin, seri portu ve yerel veritabanını yapılandırın, ardından kodu karta yükleyin.",
      ],
      [
        "Start the bridge, collect readings and train the model. Run the predictor and dashboard separately.",
        "Seri bağlantıyı başlatın, verileri toplayın ve modeli eğitin. Tahmin betiğini ve paneli ayrı çalıştırın.",
      ],
    ],
    images: [],
  },
];
export const routes = ["", "projects", "about", ...projects.map((p) => p.slug)];
export const pathFor = (slug: string, tr: boolean) => (tr ? "/tr/" : "/") + (slug ? slug + "/" : "");
export const source = (p: Project) => github + "/" + (p.repo ?? p.slug);
