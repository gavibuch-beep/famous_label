export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  country?: string;
  isPremium: boolean;
}

export interface Domain {
  id: string;
  userId: string;
  name: string;
  country: string;
  region: string;
  description: Record<string, string>;
  image?: string;
  createdAt: string;
}

export interface Wine {
  id: string;
  domainId: string;
  name: Record<string, string>;
  country: string;
  region: string;
  appellation: string;
  color: 'red' | 'white' | 'rose' | 'sparkling' | 'dessert';
  grapeVarieties: string[];
  alcoholContent: number;
  description: Record<string, string>;
  images: string[];
  videos: string[];
  createdAt: string;
}

export interface Vintage {
  id: string;
  wineId: string;
  year: number;
  productionVolume: number;
  bottlingDate: string;
  regulations: RegulatoryCompliance[];
  qrCodeId?: string;
  createdAt: string;
}

export interface RegulatoryCompliance {
  region: string;
  requirements: RegulatoryRequirement[];
  status: 'complete' | 'incomplete' | 'pending';
}

export interface RegulatoryRequirement {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  mandatory: boolean;
  completed: boolean;
  documentUrl?: string;
}

export type Language = 'en' | 'fr' | 'es' | 'it' | 'de' | 'zh';
