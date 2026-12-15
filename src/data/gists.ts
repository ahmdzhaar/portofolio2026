export interface Gist {
  id: string;
  title: string;
  description?: string;
  gistId: string; // The GitHub gist ID from the URL
  url: string; // Full GitHub gist URL
  embedUrl: string; // URL for embedding
  tags?: string[];
  createdAt?: string;
}

export const gists: Gist[] = [];
