export interface Location {
  id: string;
  name: string;
  serviceable: boolean;
}

export interface Variant {
  id: string;
  label: string;
  weight: string;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  freshness: string;
  availability: 'Available' | 'Limited' | 'Out of stock';
  variants: Variant[];
}

export interface CartItem {
  variantId: string;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Order {
  id: string;
  createdAt: string;
  total: number;
  status: 'Processing' | 'Ready for dispatch' | 'Delivered';
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details: unknown;
  };
}
