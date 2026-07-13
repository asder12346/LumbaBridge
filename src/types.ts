export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  type: 'sale' | 'rent';
  status: 'available' | 'sold' | 'pending';
  description?: string;
  amenities?: string[];
  gallery?: string[];
  agent?: {
    name: string;
    phone: string;
    email: string;
    imageUrl: string;
  };
}

export interface Review {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}
