
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Appetizers' | 'Main Course' | 'Drinks' | 'Desserts';
  image: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BusinessInfo {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  hours: {
    mon_fri: string;
    sat_sun: string;
  };
  website: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  icon: 'legal' | 'accounting' | 'hvac' | 'realestate' | 'auto';
  image: string;
}
