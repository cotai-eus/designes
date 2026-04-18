
export enum ThemeSession {
  CLOUDFLARE = 'Cloudflare Core',
  GLASSMORPHISM = 'Glassmorphism',
  CYBER = 'Cyber-Security',
  BRUTALISM = 'Minimalist Brutalism',
  SOFT_TEAL = 'Soft Teal'
}

export interface FileData {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadDate: string;
}
