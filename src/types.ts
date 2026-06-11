export interface Perfume {
  id: string;
  nameEN: string;
  nameAR: string;
  taglineEN: string;
  taglineAR: string;
  descriptionEN: string;
  descriptionAR: string;
  category: 'amber' | 'floral' | 'fresh' | 'woody';
  categoryLabelEN: string;
  categoryLabelAR: string;
  image: string;
  prices: {
    '50ml': number;
    '100ml': number;
  };
  notes: {
    top: string[];
    middle: string[];
    base: string[];
  };
  notesAR: {
    top: string[];
    middle: string[];
    base: string[];
  };
  intensity: number; // 1 to 5
  longevity: string;
  longevityAR: string;
  rating: number;
  reviewsCount: number;
  featured?: boolean;
}

export interface CartItem {
  perfume: Perfume;
  selectedSize: '50ml' | '100ml';
  quantity: number;
}

export interface CustomBlend {
  baseNote: string;
  middleNote: string;
  topNote: string;
  bottleStyle: string;
  labelName: string;
  size: '50ml' | '100ml';
  price: number;
}

