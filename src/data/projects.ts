export interface Project {
  id: string;
  category: "Web & Bisnis" | "AI & Sistem Pakar" | "IoT";
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  image?: string;
  features?: string[];
  showcaseImages?: string[];
  challenges?: string;
  solution?: string;
  outcome?: string;
}

export const projects: Project[] = [
  {
    "id": "katalogku",
    "title": "KatalogKu",
    "description": "Platform katalog online dan kasir untuk UMKM dengan pengelolaan produk, transaksi, akun kasir, dan shift.",
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "SQLite",
      "Docker"
    ],
    "demo": "https://katalog.cv",
    "category": "Web & Bisnis"
  },
  {
    "id": "toko-solvix",
    "title": "Toko Solvix",
    "description": "Website katalog dan kasir untuk membantu UMKM menampilkan produk serta mengelola pesanan.",
    "tech": [
      "TypeScript",
      "Next.js"
    ],
    "demo": "https://tokosolvix.com",
    "category": "Web & Bisnis"
  },
  {
    "id": "lovethings",
    "title": "Love Things",
    "description": "Aplikasi photobooth jarak jauh untuk pengalaman foto bersama secara online.",
    "tech": [
      "Web",
      "Photobooth"
    ],
    "demo": "https://lovethings.cv",
    "category": "Web & Bisnis"
  },
  {
    "id": "cspintar",
    "title": "CS Pintar",
    "description": "Platform chatbot WhatsApp berbasis AI untuk kebutuhan komunikasi bisnis.",
    "tech": [
      "PHP",
      "WhatsApp",
      "AI"
    ],
    "demo": "https://cspintar.id",
    "category": "Web & Bisnis"
  },
  {
    "id": "futsal",
    "title": "Futsal Tiga Putri",
    "description": "Website layanan booking lapangan futsal dengan halaman informasi untuk pelanggan.",
    "tech": [
      "PHP",
      "Web"
    ],
    "demo": "https://futsaltigaputri.com",
    "category": "Web & Bisnis"
  },
  {
    "id": "diagnoknn",
    "title": "DiagnoKNN",
    "description": "Aplikasi web diagnosis dan klasifikasi menggunakan pendekatan K-Nearest Neighbors.",
    "tech": [
      "PHP",
      "KNN"
    ],
    "demo": "https://klasipus.com",
    "category": "AI & Sistem Pakar"
  },
  {
    "id": "lelexpert",
    "title": "Sistem Pakar Lele",
    "description": "Aplikasi web sistem pakar untuk membantu penelusuran permasalahan budidaya lele.",
    "tech": [
      "Web",
      "Sistem Pakar"
    ],
    "demo": "https://lelexpert.com",
    "category": "AI & Sistem Pakar"
  },
  {
    "id": "sagu-monitor",
    "title": "Sagu Monitor",
    "description": "Sistem IoT untuk memantau suhu dan kelembapan penyimpanan tepung sagu, dilengkapi backend dan aplikasi Android.",
    "tech": [
      "ESP32",
      "DHT22",
      "DS18B20",
      "Laravel",
      "MySQL",
      "Kotlin",
      "Jetpack Compose"
    ],
    "demo": "https://lelexpert.site",
    "category": "IoT",
    "features": [
      "Pembacaan suhu dan kelembapan melalui ESP32",
      "Sensor DHT22/AM2302 dan DS18B20",
      "Grafik dan riwayat pembacaan sensor",
      "Status Aman, Waspada, dan Bahaya",
      "Notifikasi WhatsApp dan Telegram",
      "Aplikasi Android berbasis Kotlin dan Jetpack Compose"
    ]
  },
  {
    "id": "soil-monitor",
    "title": "Soil Monitor",
    "description": "Sistem monitoring kelembapan dan suhu tanah dari ESP32 melalui REST API, dengan aplikasi Android pendamping. Tautan proyek membuka endpoint kesehatan backend.",
    "tech": [
      "ESP32",
      "Laravel",
      "REST API",
      "Android",
      "Java"
    ],
    "demo": "https://api.futsaltigaputri.site/api/health",
    "category": "IoT",
    "features": [
      "Pembacaan kelembapan dan suhu tanah melalui ESP32",
      "Pengiriman data sensor melalui REST API",
      "Riwayat, grafik, dan pengaturan batas per perangkat",
      "Peringatan kondisi tanah",
      "Notifikasi WhatsApp dan Telegram",
      "Aplikasi Android pendamping"
    ]
  },
  {
    "id": "management-batik",
    "title": "Management Batik",
    "description": "Aplikasi manajemen usaha Batik Inhil Sri Tanjung dengan akses pengguna melalui halaman login.",
    "tech": [
      "Vue",
      "Web"
    ],
    "demo": "https://batikinhilsritanjung.com",
    "category": "Web & Bisnis"
  },
  {
    "id": "teriniaga",
    "title": "TeriNiaga",
    "description": "Aplikasi web manajemen usaha Rumah Teri dengan halaman pengelolaan untuk pengguna terdaftar.",
    "tech": [
      "PHP",
      "Web"
    ],
    "demo": "https://rumahteri.com",
    "category": "Web & Bisnis"
  },
  {
    "id": "sipak-pisang",
    "title": "SIPAK Pisang",
    "description": "Website sistem pakar untuk membantu identifikasi permasalahan tanaman pisang.",
    "tech": [
      "PHP",
      "Sistem Pakar"
    ],
    "demo": "https://pakarpisang.my.id",
    "category": "AI & Sistem Pakar"
  },
  {
    "id": "premore",
    "title": "Premore / Coffee Naura",
    "description": "Aplikasi pemesanan menu melalui QR untuk Angkringan Coffee Naura.",
    "tech": [
      "Laravel",
      "QR Ordering"
    ],
    "demo": "https://premore.app",
    "category": "Web & Bisnis"
  },
  {
    "id": "sawitpredict",
    "title": "SawitPredict",
    "description": "Aplikasi web prediksi dan analisis terkait kelapa sawit.",
    "tech": [
      "Web",
      "Prediksi"
    ],
    "demo": "https://sawitpredict.com",
    "category": "AI & Sistem Pakar"
  },
  {
    "id": "sistem-pakar-efendi",
    "title": "Sistem Pakar Efendi",
    "description": "Aplikasi web diagnosis kelapa sawit dengan halaman konsultasi sistem pakar.",
    "tech": [
      "Web",
      "Sistem Pakar"
    ],
    "demo": "https://tbmsawitcek.com",
    "category": "AI & Sistem Pakar"
  },
  {
    "id": "thejubel",
    "title": "The Jubel",
    "description": "Website layanan akun Mobile Legends dengan halaman informasi dan penawaran produk digital.",
    "tech": [
      "JavaScript",
      "Web"
    ],
    "demo": "https://thejubel.com",
    "category": "Web & Bisnis"
  },
  {
    "id": "inhilapp",
    "title": "InhilApp",
    "description": "Aplikasi web InhilApp yang diterapkan melalui Vercel.",
    "tech": [
      "TypeScript",
      "Vercel"
    ],
    "demo": "https://inhilapp.vercel.app",
    "category": "Web & Bisnis",
    "github": "https://github.com/ahmdzhaar/inhilapp"
  },
  {
    "id": "inhilcargo",
    "title": "Inhilcargo",
    "description": "Website jasa angkutan dan pindahan untuk menampilkan layanan Inhilcargo.",
    "tech": [
      "JavaScript",
      "Web",
      "Vercel"
    ],
    "demo": "https://inhilcargotbh.vercel.app",
    "category": "Web & Bisnis",
    "github": "https://github.com/ahmdzhaar/inhilcargotbh"
  }
];
