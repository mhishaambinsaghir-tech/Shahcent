export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  top_notes: string;
  middle_notes: string;
  base_notes: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderData {
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  postal_code: string;
  payment_method: 'card' | 'cod';
  total: number;
  items: CartItem[];
}
