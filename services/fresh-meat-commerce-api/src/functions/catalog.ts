import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import type { Product } from '@fresh-meat/contracts';

const products: Product[] = [
  { id:'chicken-breast', slug:'chicken-breast-boneless', name:'Chicken Breast (Boneless)', category:'Chicken', image:'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=85', freshness:'Chilled · packed today', availability:'Available', variants:[{id:'chicken-breast-500',label:'Boneless',weight:'500 g',price:259},{id:'chicken-breast-1kg',label:'Boneless',weight:'1 kg',price:518}] },
  { id:'chicken-curry', slug:'chicken-curry-cut', name:'Chicken Curry Cut', category:'Chicken', image:'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=900&q=85', freshness:'Chilled · ready to cook', availability:'Limited', variants:[{id:'chicken-curry-500',label:'Curry cut',weight:'500 g',price:189}] },
  { id:'goat-curry', slug:'goat-curry-cut', name:'Goat Curry Cut', category:'Goat', image:'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=85', freshness:'Chilled · use within 2 days', availability:'Limited', variants:[{id:'goat-curry-500',label:'Curry cut',weight:'500 g',price:449}] },
];

app.http('catalog', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'catalog',
  handler: async (request: HttpRequest, _context: InvocationContext): Promise<HttpResponseInit> => {
    const category = request.query.get('category');
    const search = request.query.get('q')?.toLowerCase();
    const filtered = products.filter((product) => (!category || category === 'All' || product.category === category) && (!search || product.name.toLowerCase().includes(search)));
    return { status: 200, jsonBody: { products: filtered } };
  },
});
