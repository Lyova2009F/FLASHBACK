export type VisualFallbackTheme =
  | 'sci-fi'
  | 'tactical'
  | 'dungeon'
  | 'racing'
  | 'survival'
  | 'puzzle'
  | 'web-game'
  | 'ecommerce'
  | 'website';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  categoryLabel: string;
  platformLabel: string;
  year: string;
  order: number;
  shortDescription: string;
  fullDescription: string;
  highlights: string;
  role: string;
  tags: string[];
  metrics: ProjectMetric[];
  imageUrl?: string;
  galleryImages?: string[];
  fallbackTheme: VisualFallbackTheme;
  demoUrl?: string;
  repoUrl?: string;
  demoType: 'web-app' | 'playable-canvas';
}

export interface PortfolioProfile {
  authorName: string;
  brandWordmark: string;
  headline: string;
  subheadline: string;
  heroImageUrl: string;
  contactEmail: string;
  telegram: string;
}

export interface PortfolioState {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
}
