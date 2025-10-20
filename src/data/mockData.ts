import { Domain, Wine, Vintage } from '../types';

export const mockDomains: Domain[] = [
  {
    id: '1',
    userId: '1',
    name: 'Château Margaux',
    country: 'France',
    region: 'Bordeaux',
    description: {
      en: 'Premier Grand Cru Classé estate in Margaux appellation',
      fr: 'Domaine Premier Grand Cru Classé de l\'appellation Margaux'
    },
    image: 'https://d64gsuwffb70l.cloudfront.net/68f5d61d3e07161689667290_1760941661549_58357586.webp',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    userId: '1',
    name: 'Tenuta San Guido',
    country: 'Italy',
    region: 'Tuscany',
    description: {
      en: 'Home of the legendary Sassicaia wine',
      fr: 'Maison du légendaire vin Sassicaia'
    },
    image: 'https://d64gsuwffb70l.cloudfront.net/68f5d61d3e07161689667290_1760941663257_c4c613fb.webp',
    createdAt: '2024-02-10T10:00:00Z'
  }
];

export const mockWines: Wine[] = [
  {
    id: '1',
    domainId: '1',
    name: { en: 'Grand Vin', fr: 'Grand Vin' },
    country: 'France',
    region: 'Bordeaux',
    appellation: 'Margaux AOC',
    color: 'red',
    grapeVarieties: ['Cabernet Sauvignon', 'Merlot', 'Petit Verdot'],
    alcoholContent: 13.5,
    description: {
      en: 'Elegant and powerful Bordeaux blend',
      fr: 'Assemblage bordelais élégant et puissant'
    },
    images: ['https://d64gsuwffb70l.cloudfront.net/68f5d61d3e07161689667290_1760941650691_c4a30f87.webp'],
    videos: [],
    createdAt: '2024-03-01T10:00:00Z'
  }
];
