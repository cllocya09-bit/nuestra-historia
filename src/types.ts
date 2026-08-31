export type LayoutType = 
  | 'split-left' 
  | 'split-right' 
  | 'cinematic-full' 
  | 'polaroid' 
  | 'portrait-card'
  | 'wide-focus';

export interface PhotoMemory {
  id: string;
  number: string; // e.g. "01"
  title: string;
  date?: string; // e.g. "Octubre 2023"
  location?: string;
  image: string; // Path or URL (e.g. "/fotos/foto01.jpg")
  fallbackImage: string; // High-res curated aesthetic fallback
  caption: string;
  quote?: string;
  layoutType: LayoutType;
  accentNote?: string;
}

export interface TimelineMilestone {
  number: string; // "01"
  title: string; // "El comienzo"
  period?: string; // "Los primeros días"
  description: string;
  detailQuote?: string;
  image?: string;
  fallbackImage?: string;
}

export interface ReflectionQuote {
  lead?: string;
  mainText: string;
  subText?: string;
}

export interface FinalMemoryItem {
  id: string;
  number: string;
  title: string;
  image: string;
  fallbackImage: string;
  thought: string;
}

export interface AppExperienceData {
  hero: {
    title: string;
    subtitle: string;
    coverImage: string;
    coverFallbackImage: string;
    ctaText: string;
    musicNotice: string;
  };
  intro: {
    quote: string;
    subquote?: string;
  };
  memories: PhotoMemory[];
  timeline: {
    sectionTitle: string;
    sectionSubtitle: string;
    milestones: TimelineMilestone[];
  };
  reflection: {
    mainHeading: string;
    paragraphs: string[];
    closingInsight: string;
  };
  lastMemories: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: FinalMemoryItem[];
  };
  finalScreen: {
    part1: string;
    part2: string;
    part3: string;
    signature: string;
  };
}
