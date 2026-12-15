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
}

export const experiences: Experience[] = [];
