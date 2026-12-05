import type { CartItem, Location, Order, Product, User } from '@fresh-meat/contracts';

export interface ApiClient {
  listLocations(postalCode: string): Promise<Location[]>;
  listProducts(locationId: string, category?: string, search?: string): Promise<Product[]>;
  getProduct(slug: string, locationId: string): Promise<Product | null>;
  validateCart(locationId: string, items: CartItem[]): Promise<{ subtotal: number; issues: string[] }>;
  listOrders(): Promise<Order[]>;
  createOrder(input: {
    locationId: string;
    items: CartItem[];
    deliveryDetails: { address: string; postalCode: string; fulfillment: 'Delivery' | 'Pickup' };
    paymentSelection: 'Confirm with the team';
  }): Promise<Order>;
  getCurrentUser(): Promise<User | null>;
  login(email: string, password: string): Promise<User>;
  logout(): Promise<void>;
  createAccount(name: string, email: string, password: string): Promise<User>;
}
