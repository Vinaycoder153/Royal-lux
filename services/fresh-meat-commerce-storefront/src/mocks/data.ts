import type { Location, Order, Product, User } from '@fresh-meat/contracts';

export const locations: Location[] = [
  { id: 'location-a', name: 'Central Fresh Market', serviceable: true },
  { id: 'location-b', name: 'Northside Counter', serviceable: true },
];

export const products: Product[] = [
  {
    id: 'chicken-breast', slug: 'chicken-breast-boneless', name: 'Chicken Breast (Boneless)', category: 'Chicken',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=85',
    freshness: 'Chilled · packed today', availability: 'Available',
    variants: [{ id: 'chicken-breast-500', label: 'Boneless', weight: '500 g', price: 259 }, { id: 'chicken-breast-1kg', label: 'Boneless', weight: '1 kg', price: 518 }],
  },
  {
    id: 'chicken-curry', slug: 'chicken-curry-cut', name: 'Chicken Curry Cut', category: 'Chicken',
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=900&q=85',
    freshness: 'Chilled · ready to cook', availability: 'Limited',
    variants: [{ id: 'chicken-curry-500', label: 'Curry cut', weight: '500 g', price: 189 }, { id: 'chicken-curry-1kg', label: 'Curry cut', weight: '1 kg', price: 378 }],
  },
  {
    id: 'goat-curry', slug: 'goat-curry-cut', name: 'Goat Curry Cut', category: 'Goat',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=85',
    freshness: 'Chilled · use within 2 days', availability: 'Limited',
    variants: [{ id: 'goat-curry-500', label: 'Curry cut', weight: '500 g', price: 449 }],
  },
  {
    id: 'fish-fillet', slug: 'fresh-fish-fillet', name: 'Fresh Fish Fillet', category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85',
    freshness: 'Ice-packed · landed today', availability: 'Available',
    variants: [{ id: 'fish-fillet-500', label: 'Fillet', weight: '500 g', price: 329 }],
  },
  {
    id: 'signature-ribeye', slug: 'signature-ribeye', name: 'Signature Ribeye', category: 'Butcher’s counter',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=900&q=85',
    freshness: 'Cut to order · 300 g', availability: 'Available',
    variants: [{ id: 'ribeye-300', label: 'Ribeye', weight: '300 g', price: 689 }],
  },
  {
    id: 'market-prawns', slug: 'market-prawns', name: 'Jumbo Market Prawns', category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85',
    freshness: 'Whole · four pieces', availability: 'Available',
    variants: [{ id: 'prawns-4', label: 'Shell-on', weight: '4 pcs', price: 549 }],
  },
  {
    id: 'market-apples', slug: 'market-apples', name: 'Crisp Market Apples', category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=85',
    freshness: 'Selected by the piece', availability: 'Available',
    variants: [{ id: 'apples-4', label: 'Four pieces', weight: '4 pcs', price: 159 }],
  },
  {
    id: 'garden-greens', slug: 'garden-greens', name: 'Garden Greens', category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85',
    freshness: 'Washed greens · 200 g', availability: 'Available',
    variants: [{ id: 'greens-200', label: 'Washed', weight: '200 g', price: 119 }],
  },
  {
    id: 'heirloom-tomatoes', slug: 'heirloom-tomatoes', name: 'Heirloom Tomatoes', category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=85',
    freshness: 'Grown for flavour', availability: 'Limited',
    variants: [{ id: 'tomatoes-500', label: 'Whole', weight: '500 g', price: 139 }],
  },
  {
    id: 'country-butter', slug: 'cultured-country-butter', name: 'Cultured Country Butter', category: 'Pantry',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=900&q=85',
    freshness: 'Small-batch pantry staple', availability: 'Available',
    variants: [{ id: 'butter-200', label: 'Salted', weight: '200 g', price: 229 }],
  },
  {
    id: 'herb-chicken-kit', slug: 'herb-chicken-kit', name: 'Herb Roast Chicken Kit', category: 'Ready to cook',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85',
    freshness: 'Seasoned · ready for the oven', availability: 'Limited',
    variants: [{ id: 'chicken-kit-700', label: 'Family kit', weight: '700 g', price: 499 }],
  },
];

export const orders: Order[] = [
  { id: 'ORD-26041', createdAt: '2026-12-04', total: 259, status: 'Processing' },
  { id: 'ORD-26042', createdAt: '2026-12-03', total: 638, status: 'Ready for dispatch' },
  { id: 'ORD-26043', createdAt: '2026-12-01', total: 518, status: 'Delivered' },
];

export const seededUser: User = { id: 'user-1', name: 'Aarav Mehta', email: 'aarav@example.com' };
