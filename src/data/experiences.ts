export interface Experience {
  id: string;
  company: string;
  position: string;
  jobType?: string;
  duration: string;
  description?: string;
  bulletPoints?: string[];
  tech: string[];
  location?: string;
  links?: { label: string; href: string }[];
  milestone?: string;
}

export const experiences: Experience[] = [
  {
    "id": "software-developer",
    "company": "Pengembangan Produk Digital",
    "position": "Software Developer — Web, Android & IoT",
    "duration": "Saat ini",
    "jobType": "Independent",
    "description": "Mengembangkan aplikasi web, aplikasi Android, dan sistem IoT untuk kebutuhan usaha serta monitoring. Pengalaman membangun bisnis menjadi dasar dalam merancang solusi yang praktis digunakan.",
    "bulletPoints": [
      "Membangun katalog online, sistem kasir, aplikasi manajemen, dan layanan chatbot WhatsApp.",
      "Menghubungkan perangkat ESP32, REST API, dashboard monitoring, serta aplikasi Android.",
      "Menangani pengembangan antarmuka, backend, database, integrasi layanan, dan deployment aplikasi."
    ],
    "tech": [
      "Web Development",
      "Android",
      "IoT",
      "API Integration",
      "Deployment"
    ]
  },
  {
    "id": "zharcompany",
    "company": "ZHARCompany",
    "position": "Founder & Entrepreneur",
    "duration": "Saat ini",
    "jobType": "Entrepreneurship",
    "description": "Membangun ZHARCompany sebagai identitas yang menaungi dan memperkenalkan berbagai bisnis saya, dari layanan digital hingga jasa angkutan.",
    "bulletPoints": [
      "Menghubungkan pengalaman operasional bisnis dengan pengembangan teknologi.",
      "Membangun identitas merek dan memperkenalkan lini usaha melalui kanal digital."
    ],
    "tech": [
      "Entrepreneurship",
      "Brand Development",
      "Digital Business"
    ],
    "links": [
      {
        "label": "Instagram @zharcompany",
        "href": "https://www.instagram.com/zharcompany/"
      }
    ]
  },
  {
    "id": "thejubel",
    "company": "THEJUBEL",
    "position": "Founder & Business Owner",
    "duration": "Perjalanan bisnis",
    "jobType": "Gaming Commerce",
    "description": "Membangun bisnis jual beli akun Mobile Legends melalui Instagram @thejubel_ml dan website thejubel.com.",
    "milestone": "Pernah mencapai 100 ribu pengikut Instagram dan 36,6 ribu pengikut TikTok",
    "bulletPoints": [
      "Mengembangkan kanal penjualan melalui media sosial dan website.",
      "Mengelola pemasaran, komunikasi pelanggan, dan operasional transaksi produk digital."
    ],
    "tech": [
      "E-Commerce",
      "Digital Marketing",
      "Customer Service"
    ],
    "links": [
      {
        "label": "thejubel.com",
        "href": "https://thejubel.com/"
      },
      {
        "label": "Instagram @thejubel_ml",
        "href": "https://www.instagram.com/thejubel_ml/"
      },
      { "label": "TikTok @thejubel_ml", "href": "https://www.tiktok.com/@thejubel_ml" }
    ]
  },
  {
    "id": "inhilcargo",
    "company": "INHILCARGO",
    "position": "Founder & Business Owner",
    "duration": "Perjalanan bisnis",
    "jobType": "Transport & Services",
    "description": "Membangun usaha jasa angkutan untuk melayani kebutuhan pengiriman dan perpindahan barang pelanggan.",
    "bulletPoints": [
      "Mengelola komunikasi pelanggan dan koordinasi layanan angkutan.",
      "Mengembangkan kehadiran digital usaha melalui Instagram dan website.",
      "Menerapkan chatbot CSPintar sebagai bagian dari penelitian layanan pelanggan berbasis WhatsApp."
    ],
    "tech": [
      "Service Operations",
      "Customer Relations",
      "Business Digitalization"
    ],
    "links": [
      {
        "label": "Instagram @inhilcargo",
        "href": "https://www.instagram.com/inhilcargo/"
      },
      {
        "label": "Website Inhilcargo",
        "href": "https://inhilcargotbh.vercel.app/"
      }
    ]
  },
  {
    "id": "thejoki",
    "company": "THEJOKI",
    "position": "Founder & Business Owner",
    "duration": "Bisnis sebelumnya",
    "jobType": "Gaming Services",
    "description": "Memulai perjalanan wirausaha melalui bisnis jasa joki Mobile Legends dengan akun Instagram @thejoki_ml.",
    "milestone": "Pernah mencapai 20 ribu pengikut di Instagram",
    "bulletPoints": [
      "Mengembangkan audiens dan pemasaran layanan melalui Instagram.",
      "Mengelola pesanan, komunikasi pelanggan, dan koordinasi penyelesaian layanan."
    ],
    "tech": [
      "Social Media Marketing",
      "Service Operations",
      "Entrepreneurship"
    ],
    "links": [
      {
        "label": "Instagram @thejoki_ml",
        "href": "https://www.instagram.com/thejoki_ml/"
      }
    ]
  }
];
