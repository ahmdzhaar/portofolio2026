export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
  certificateImage?: string; // Path to certificate image/PDF
  description?: string;
}

export const certifications: Certification[] = [];
