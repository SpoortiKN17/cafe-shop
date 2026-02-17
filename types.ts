
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Coffee' | 'Tea' | 'Pastries' | 'Seasonal';
  image: string;
  isPopular?: boolean;
}

export interface Recommendation {
  item: string;
  reason: string;
  pairing: string;
}

export type Category = 'All' | 'Coffee' | 'Tea' | 'Pastries' | 'Seasonal';
