import type { ApiClient } from './types';
import { getPreviewState } from './previewState';
import { locations, orders, products, seededUser } from '../mocks/data';

async function resolvePreview<T>(value: T): Promise<T> {
  const state = getPreviewState();
  await new Promise((resolve) => setTimeout(resolve, state === 'loading' ? 1800 : 180));
  if (state === 'error') throw new Error('We could not reach the fresh catalog. Please try again.');
  if (state === 'empty') {
    return (Array.isArray(value) ? [] : null) as T;
  }
  return value;
}

export const mockClient: ApiClient = {
  async listLocations(postalCode: string) {
    void postalCode;
    return resolvePreview(locations.filter((location) => location.serviceable));
  },
  async listProducts(locationId: string, category?: string, search?: string) {
    void locationId;
    const filtered = products.filter((product) => {
      const categoryMatch = !category || category === 'All' || product.category === category;
      const searchMatch = !search || product.name.toLowerCase().includes(search.toLowerCase());
      return categoryMatch && searchMatch;
    });
    return resolvePreview(filtered);
  },
  async getProduct(slug: string, locationId: string) {
    void locationId;
    return resolvePreview(products.find((product) => product.slug === slug) ?? null);
  },
  async validateCart(locationId: string, items) {
    void locationId;
    const subtotal = items.reduce((total, item) => {
      const variant = products.flatMap((product) => product.variants).find((candidate) => candidate.id === item.variantId);
      return total + (variant?.price ?? 0) * item.quantity;
    }, 0);
    return resolvePreview({ subtotal, issues: [] });
  },
  async listOrders() {
    return resolvePreview(orders);
  },
  async createOrder(input) {
    const result = await resolvePreview(true);
    void result;
    const total = input.items.reduce((sum, item) => {
      const variant = products.flatMap((product) => product.variants).find((candidate) => candidate.id === item.variantId);
      return sum + (variant?.price ?? 0) * item.quantity;
    }, 0);
    const order = {
      id: `ORD-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      total,
      status: 'Processing' as const,
    };
    orders.unshift(order);
    return order;
  },
  async getCurrentUser() {
    return resolvePreview(seededUser);
  },
  async login(email: string, password: string) {
    void password;
    return resolvePreview({ ...seededUser, email });
  },
  async logout() {
    await new Promise((resolve) => setTimeout(resolve, 100));
  },
  async createAccount(name: string, email: string, password: string) {
    void password;
    return resolvePreview({ id: 'new-user', name, email });
  },
};
