export interface Project {
  id: string;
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
  { id: "katalogku", title: "KatalogKu", description: "Platform katalog online dan kasir untuk UMKM dengan pengelolaan produk, transaksi, akun kasir, dan shift.", tech: ["Next.js", "React", "TypeScript", "SQLite", "Docker"], demo: "https://katalog.cv", github: "https://github.com/ahmdzhaar/katalogumkm" }
];
