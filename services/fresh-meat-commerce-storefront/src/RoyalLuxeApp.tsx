import { lazy, Suspense, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Fish, Heart, Leaf,
  MapPin, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, UserRound, X,
} from 'lucide-react';
import type { CartItem, Location, Order, Product, User, Variant } from '@fresh-meat/contracts';
import { api } from './api';
import { setPreviewState, type PreviewDataState } from './api/previewState';
const RoyalHeroScene = lazy(() => import('./RoyalHeroScene'));

type View = 'shop' | 'orders' | 'account' | 'login' | 'create';
type CartLine = CartItem & { product: Product; variant: Variant };

const categories = [
  { name: 'The butcher', filter: 'All', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=85', note: 'Thoughtful cuts, chosen well' },
  { name: 'From the sea', filter: 'Seafood', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=85', note: 'A quieter kind of catch' },
  { name: 'Orchard & field', filter: 'Fruits', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=85', note: 'Seasonal market favourites' },
  { name: 'Ready to cook', filter: 'Ready to cook', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=85', note: 'A beautiful start to supper' },
];

const filters = ['Everything', 'Butcher’s counter', 'Chicken', 'Seafood', 'Fruits', 'Vegetables', 'Pantry', 'Ready to cook'];

export default function RoyalLuxeApp() {
  const [view, setView] = useState<View>('shop');
  const [locations, setLocations] = useState<Location[]>([]);
  const [locationId, setLocationId] = useState('location-a');
  const [products, setProducts] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Everything');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const [nextLocations, nextProducts, currentUser] = await Promise.all([
          api.listLocations(''),
          api.listProducts(locationId),
          api.getCurrentUser(),
        ]);
        if (!mounted) return;
        setLocations(nextLocations);
        setProducts(nextProducts);
        setUser(currentUser);
      } catch (caught) {
        if (mounted) setError(caught instanceof Error ? caught.message : 'The collection could not be loaded.');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => { mounted = false; };
  }, [locationId]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCartOpen(false);
        setSelectedProduct(null);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setView('shop');
        window.setTimeout(() => document.getElementById('product-search')?.focus(), 0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (view !== 'shop' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll<HTMLElement>('.section-heading, .category-grid, .collection-controls, .quality-story, .market-note, .promise-strip');
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    for (const target of targets) {
      target.classList.add('scroll-reveal');
      observer.observe(target);
    }
    return () => observer.disconnect();
  }, [view, loading]);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesText = `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = activeFilter === 'Everything'
      || (activeFilter === 'Butcher’s counter' && ['Chicken', 'Goat', 'Butcher’s counter'].includes(product.category))
      || product.category === activeFilter;
    return matchesText && matchesFilter;
  }), [products, search, activeFilter]);

  const cartLines = useMemo(() => cart.flatMap((item) => {
    const product = products.find((candidate) => candidate.variants.some((variant) => variant.id === item.variantId));
    const variant = product?.variants.find((candidate) => candidate.id === item.variantId);
    return product && variant ? [{ ...item, product, variant }] : [];
  }), [cart, products]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartLines.reduce((total, line) => total + line.variant.price * line.quantity, 0);
  const searchShortcut = navigator.platform.includes('Mac') ? '⌘ K' : 'Ctrl K';
              <label className="search-control"><Search size={16} /><input id="product-search" type="search" value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Search the market" /><kbd>{searchShortcut}</kbd></label>

  function addToCart(product: Product, variant: Variant, quantity = 1) {
    setCart((current) => {
      const existing = current.find((item) => item.variantId === variant.id);
      if (!existing) return [...current, { variantId: variant.id, quantity }];
      return current.map((item) => item.variantId === variant.id ? { ...item, quantity: item.quantity + quantity } : item);
    });
    setToast(`${product.name} added to your bag`);
  }

  function updateQuantity(variantId: string, quantity: number) {
    setCart((current) => quantity <= 0
      ? current.filter((item) => item.variantId !== variantId)
      : current.map((item) => item.variantId === variantId ? { ...item, quantity } : item));
  }

  function chooseCollection(filter: string) {
    setActiveFilter(filter === 'All' ? 'Everything' : filter);
    setView('shop');
    window.setTimeout(() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }), 20);
  }

  async function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const address = String(form.get('address') ?? '').trim();
    const postalCode = String(form.get('postalCode') ?? '').trim();
    const fulfillment = String(form.get('fulfillment') ?? 'Delivery') as 'Delivery' | 'Pickup';
    if (!address || !postalCode || cart.length === 0) return;
    try {
      const validation = await api.validateCart(locationId, cart);
      if (validation.issues.length) {
        setToast(validation.issues[0]);
        return;
      }
      const order = await api.createOrder({
        locationId,
        items: cart,
        deliveryDetails: { address, postalCode, fulfillment },
        paymentSelection: 'Confirm with the team',
      });
      setPlacedOrder(order);
      setCart([]);
      setCartOpen(false);
      setView('orders');
      setToast(`Order request ${order.id} received`);
    } catch (caught) {
      setToast(caught instanceof Error ? caught.message : 'We could not place the order request.');
    }
  }

  function logout() {
    void api.logout().then(() => setUser(null));
    setView('login');
  }

  return (
    <div className="royal-app">
      <div className="service-ribbon"><span>LOCAL DEMO · SAMPLE PRODUCTS &amp; PRICES</span><span className="ribbon-right">No real orders, payments, or live inventory</span></div>
      <header className="site-header">
        <button className="wordmark" onClick={() => { setView('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="Royal Luxe home">
          <span className="wordmark-seal">RL</span><span className="wordmark-copy"><strong>ROYAL LUXE</strong><small>FRESH MARKET</small></span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => chooseCollection('All')}>The butcher</button>
          <button onClick={() => chooseCollection('Seafood')}>Seafood</button>
          <button onClick={() => chooseCollection('Fruits')}>Market produce</button>
          <button onClick={() => chooseCollection('Ready to cook')}>Ready to cook</button>
        </nav>
        <div className="header-tools">
          <label className="delivery-location" aria-label="Choose market location">
            <MapPin size={15} strokeWidth={1.7} />
            <select value={locationId} onChange={(event) => setLocationId(event.currentTarget.value)}>
              {(locations.length ? locations : [{ id: 'location-a', name: 'Central Fresh Market', serviceable: true }]).map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}
            </select>
            <ChevronDown size={13} />
          </label>
          <button className="icon-button header-search-button" aria-label="Focus product search" onClick={() => { setView('shop'); document.getElementById('product-search')?.focus(); }}><Search size={19} strokeWidth={1.65} /></button>
          <button className="icon-button account-button" aria-label={user ? 'Open account' : 'Sign in'} onClick={() => setView(user ? 'account' : 'login')}><UserRound size={19} strokeWidth={1.65} /></button>
          <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Open shopping bag, ${cartCount} items`}><ShoppingBag size={18} strokeWidth={1.7} /><span>Bag</span><span className="bag-count">{cartCount}</span></button>
          <button className="mobile-menu icon-button" aria-label="Open collections" onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}><Menu size={20} /></button>
        </div>
      </header>

      {import.meta.env.DEV && <PreviewSwitcher />}

      {view === 'shop' && (
        <main>
          <section className="royal-hero" aria-labelledby="hero-title">
            <div className="hero-grain" aria-hidden="true" />
            <div className="hero-content">
              <div className="hero-kicker"><span className="kicker-line" /> THE ROYAL LUXE EDITION <Sparkles size={13} /></div>
              <h1 id="hero-title">Good things<br /><em>gather here.</em></h1>
              <p>A considered market of beautiful cuts, pristine seafood and the everyday things that make a table feel like yours.</p>
              <div className="hero-ctas">
                <button className="button button-champagne" onClick={() => chooseCollection('All')}>Explore the market <ArrowRight size={16} /></button>
                <a className="text-link hero-secondary" href="#our-standard">Our point of view <ArrowUpRight size={15} /></a>
              </div>
              <div className="hero-footnote"><span className="hero-stamp">RL</span><span>A little more intention<br />in every ingredient.</span></div>
            </div>
            <div className="hero-art"><Suspense fallback={<div className="hero-scene-loading" aria-hidden="true" />}><RoyalHeroScene /></Suspense><div className="hero-art-number">01 <span>/</span> 04</div></div>
            <a className="hero-scroll" href="#categories"><span>SCROLL TO DISCOVER</span><span className="scroll-rule" /></a>
          </section>

          <section className="category-section section-wrap" id="categories" aria-labelledby="category-title">
            <div className="section-heading category-heading">
              <div><p className="eyebrow">A market worth wandering</p><h2 id="category-title">Find your <em>favourite.</em></h2></div>
              <p className="section-aside">From the centre of the table<br />to the little things around it.</p>
            </div>
            <div className="category-grid">
              {categories.map((category, index) => (
                <button className={`category-tile category-tile-${index + 1}`} key={category.name} onClick={() => chooseCollection(category.filter)}>
                  <img src={category.image} alt="" loading="lazy" onError={imageFallback} />
                  <span className="category-shade" />
                  <span className="category-index">0{index + 1}</span>
                  <span className="category-caption"><small>{category.note}</small><strong>{category.name}</strong></span>
                  <span className="category-arrow"><ArrowUpRight size={17} /></span>
                </button>
              ))}
            </div>
          </section>

          <section className="collection-section section-wrap" id="collection" aria-labelledby="collection-title">
            <div className="section-heading collection-heading">
              <div><p className="eyebrow">The signature collection</p><h2 id="collection-title">Chosen for <em>the occasion.</em></h2></div>
              <p className="section-aside">Distinctive ingredients, thoughtfully<br />priced and easy to make your own.</p>
            </div>
            <div className="collection-controls">
              <div className="filter-tabs" role="group" aria-label="Filter by collection">
                {filters.map((filter) => <button key={filter} className={activeFilter === filter ? 'filter-tab is-active' : 'filter-tab'} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
              </div>
              <label className="search-control"><Search size={16} /><input id="product-search" type="search" value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Search the market" /><kbd>⌘ K</kbd></label>
            </div>
            {error && <div className="status-banner" role="alert"><span>{error}</span><button onClick={() => window.location.reload()}>Try again</button></div>}
            {loading ? <ProductSkeleton /> : visibleProducts.length === 0 ? <EmptyCollection onReset={() => { setSearch(''); setActiveFilter('Everything'); }} /> : (
              <div className="product-grid">
                {visibleProducts.slice(0, 8).map((product, index) => <ProductCard key={product.id} product={product} index={index} onAdd={addToCart} onOpen={setSelectedProduct} />)}
              </div>
            )}
            <div className="collection-bottom"><span>Showing {visibleProducts.length} considered finds</span><button className="text-link" onClick={() => { setActiveFilter('Everything'); setSearch(''); }}>View the full market <ArrowRight size={15} /></button></div>
          </section>

          <section className="quality-story" id="our-standard">
            <div className="quality-image"><img src="https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1400&q=88" alt="A carefully prepared cut ready for a home-cooked meal" loading="lazy" onError={imageFallback} /><span className="image-caption">THE DETAIL IS IN THE CHOICE</span></div>
            <div className="quality-copy"><p className="eyebrow">A better kind of everyday</p><h2>Know what’s on<br />your <em>table.</em></h2><p>Clear cuts. Considered weights. Freshness details that help you choose with confidence. The Royal Luxe standard begins with the information you need.</p><div className="quality-points"><div><span>01</span><strong>Choose your cut</strong><small>Find the cut and weight that suit your table.</small></div><div><span>02</span><strong>Check the details</strong><small>Review the freshness notes before you add it.</small></div><div><span>03</span><strong>Make it yours</strong><small>Build a market basket around your own plans.</small></div></div><button className="text-link quality-link" onClick={() => chooseCollection('Butcher’s counter')}>Discover the butcher’s counter <ArrowRight size={15} /></button></div>
          </section>

          <section className="market-note section-wrap">
            <div className="market-note-title"><p className="eyebrow">Everyday, with a little more thought</p><h2>Small luxuries.<br /><em>Well chosen.</em></h2></div>
            <p>Something for the fruit bowl. Something for the pantry. Something lovely for dinner tonight. Build a market basket that feels distinctly yours.</p>
            <button className="button button-forest" onClick={() => chooseCollection('Pantry')}>Browse the market <ArrowRight size={16} /></button>
            <div className="note-ornament" aria-hidden="true"><Leaf /><span>RL</span></div>
          </section>

          <section className="promise-strip" aria-label="Royal Luxe marketplace details">
            <div><MapPin size={19} /><span><strong>Location-aware</strong><small>Browse your local selection</small></span></div>
            <div><Leaf size={19} /><span><strong>Product details</strong><small>See cut, weight and freshness notes</small></span></div>
            <div><ShoppingBag size={19} /><span><strong>Your market basket</strong><small>Choose quantities before checkout</small></span></div>
            <div><Clock3 size={19} /><span><strong>Made for real life</strong><small>Good food, on your own terms</small></span></div>
          </section>
        </main>
      )}

      {view === 'orders' && <OrdersView placedOrder={placedOrder} onShop={() => setView('shop')} />}
      {view === 'account' && <AccountView user={user} onLogout={logout} onShop={() => setView('shop')} />}
      {view === 'login' && <AuthView mode="login" onBack={() => setView('shop')} onCreate={() => setView('create')} onAuthenticated={(nextUser) => { setUser(nextUser); setView('shop'); setToast('Welcome back'); }} />}
      {view === 'create' && <AuthView mode="create" onBack={() => setView('login')} onCreate={() => setView('login')} onAuthenticated={(nextUser) => { setUser(nextUser); setView('shop'); setToast('Your account is ready'); }} />}

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand"><span className="wordmark-seal">RL</span><div><strong>ROYAL LUXE</strong><small>FRESH MARKET</small></div><p>A more considered market<br />for the everyday table.</p></div><div className="footer-links"><div><small>THE MARKET</small><button onClick={() => chooseCollection('All')}>The butcher</button><button onClick={() => chooseCollection('Seafood')}>Seafood</button><button onClick={() => chooseCollection('Fruits')}>Produce</button></div><div><small>YOUR ACCOUNT</small><button onClick={() => setView('orders')}>Order history</button><button onClick={() => setView(user ? 'account' : 'login')}>Account</button><button onClick={() => setCartOpen(true)}>Shopping bag</button></div><div><small>THE EXPERIENCE</small><a href="#our-standard">Our standard</a><a href="#categories">Collections</a><span>Contact details to be confirmed</span></div></div></div>
        <div className="footer-bottom"><span>© 2026 Royal Luxe Fresh Market</span><span>Thoughtfully gathered. Beautifully delivered.</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></div>
      </footer>

      <nav className="mobile-dock" aria-label="Quick navigation">
        <button className={view === 'shop' ? 'dock-active' : ''} onClick={() => { setView('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><Leaf size={19} /><span>Market</span></button>
        <button onClick={() => { setView('shop'); document.getElementById('product-search')?.focus(); }}><Search size={19} /><span>Search</span></button>
        <button onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span>Bag{cartCount > 0 ? ` · ${cartCount}` : ''}</span></button>
        <button onClick={() => setView(user ? 'account' : 'login')}><UserRound size={19} /><span>Account</span></button>
      </nav>

      {cartOpen && <CartDrawer lines={cartLines} subtotal={subtotal} onClose={() => setCartOpen(false)} onQuantity={updateQuantity} onCheckout={placeOrder} onShop={() => setCartOpen(false)} />}
      {selectedProduct && <ProductQuickView product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={(product, variant) => { addToCart(product, variant); setSelectedProduct(null); }} />}
      {toast && <div className="toast-message" role="status"><Check size={16} />{toast}</div>}
    </div>
  );
}

function ProductCard({ product, index, onAdd, onOpen }: { product: Product; index: number; onAdd: (product: Product, variant: Variant) => void; onOpen: (product: Product) => void }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? '');
  const selected = product.variants.find((variant) => variant.id === variantId) ?? product.variants[0];
  const unitPrice = selected ? formatUnitPrice(selected) : null;
  return (
    <article className="product-card" style={{ animationDelay: `${Math.min(index, 5) * 70}ms` }}>
      <button className="product-photo" onClick={() => onOpen(product)} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" onError={imageFallback} />
        <span className={`availability ${product.availability === 'Available' ? 'availability-open' : 'availability-limited'}`}><span />{product.availability === 'Available' ? 'In the market' : 'Limited today'}</span>
        <span className="photo-index">RL / {String(index + 1).padStart(2, '0')}</span>
      </button>
      <div className="product-meta"><span>{product.category}</span><button aria-label={`More about ${product.name}`} onClick={() => onOpen(product)}><ArrowUpRight size={16} /></button></div>
      <button className="product-name" onClick={() => onOpen(product)}>{product.name}</button>
      <p className="product-freshness">{product.freshness}</p>
      <div className="product-buy-row">
        <label className="weight-select"><select aria-label={`Choose weight for ${product.name}`} value={variantId} onChange={(event) => setVariantId(event.currentTarget.value)}>{product.variants.map((variant) => <option key={variant.id} value={variant.id}>{variant.weight} · {variant.label}</option>)}</select><ChevronDown size={13} /></label>
        <div className="product-price-group"><strong className="product-price">₹{selected?.price ?? 0}</strong>{unitPrice && <small className="unit-price">{unitPrice}</small>}</div>
      </div>
      <button className="quick-add" onClick={() => selected && onAdd(product, selected)}><span>Add to bag</span><Plus size={16} /></button>
    </article>
  );
}

function ProductQuickView({ product, onClose, onAdd }: { product: Product; onClose: () => void; onAdd: (product: Product, variant: Variant) => void }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? '');
  const selected = product.variants.find((variant) => variant.id === variantId) ?? product.variants[0];
  return <div className="overlay-layer" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="quick-view" role="dialog" aria-modal="true" aria-labelledby="quick-view-title"><button className="close-button" onClick={onClose} aria-label="Close product details"><X size={19} /></button><div className="quick-view-image"><img src={product.image} alt={product.name} onError={imageFallback} /></div><div className="quick-view-copy"><p className="eyebrow">{product.category}</p><h2 id="quick-view-title">{product.name}</h2><p>{product.freshness}. Choose a weight that suits the meal you have in mind.</p><label className="detail-select">Your selection<select value={variantId} onChange={(event) => setVariantId(event.currentTarget.value)}>{product.variants.map((variant) => <option key={variant.id} value={variant.id}>{variant.weight} · {variant.label}</option>)}</select></label><div className="detail-price"><span>Market price</span><strong>₹{selected?.price ?? 0}</strong></div><button className="button button-forest full-button" onClick={() => selected && onAdd(product, selected)}>Add to bag <Plus size={16} /></button><small className="detail-disclaimer">Availability can change by location. Order requests are confirmed by the market team.</small></div></section></div>;
}

function CartDrawer({ lines, subtotal, onClose, onQuantity, onCheckout, onShop }: { lines: CartLine[]; subtotal: number; onClose: () => void; onQuantity: (variantId: string, quantity: number) => void; onCheckout: (event: FormEvent<HTMLFormElement>) => void; onShop: () => void }) {
  const [checkout, setCheckout] = useState(false);
  return <div className="drawer-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title"><header className="drawer-header"><div><p className="eyebrow">Your Royal Luxe market</p><h2 id="cart-title">{checkout ? 'A few details.' : 'Your bag.'}</h2></div><button className="close-button" onClick={onClose} aria-label="Close bag"><X size={20} /></button></header>
    {checkout ? <form className="checkout-form" onSubmit={onCheckout}><p className="checkout-note">This is a demo order request. No payment is collected, and fulfilment details will be confirmed by the market team.</p><label>Fulfilment preference<select name="fulfillment" defaultValue="Delivery"><option>Delivery</option><option>Pickup</option></select></label><label>Address or pickup notes<input name="address" placeholder="Street, building or pickup note" required /></label><label>Postal code<input name="postalCode" inputMode="numeric" placeholder="Postal code" required /></label><div className="checkout-summary"><span>Market subtotal</span><strong>₹{subtotal}</strong></div><span className="checkout-subnote">Delivery charges and payment are confirmed with the team.</span><button className="button button-forest full-button" type="submit">Request this order <ArrowRight size={16} /></button><button className="back-to-bag" type="button" onClick={() => setCheckout(false)}>← Back to your bag</button></form>
    : <>{lines.length === 0 ? <div className="empty-bag"><span className="empty-bag-seal"><ShoppingBag size={23} /></span><h3>Your bag is taking a moment.</h3><p>Gather a few things from the market and they’ll appear here.</p><button className="button button-forest" onClick={onShop}>Explore the market <ArrowRight size={15} /></button></div> : <><div className="cart-lines">{lines.map((line) => <article className="cart-line" key={line.variantId}><img src={line.product.image} alt="" onError={imageFallback} /><div className="cart-line-copy"><small>{line.product.category}</small><strong>{line.product.name}</strong><span>{line.variant.weight} · {line.variant.label}</span><div className="quantity-control"><button onClick={() => onQuantity(line.variantId, line.quantity - 1)} aria-label={`Remove one ${line.product.name}`}><Minus size={13} /></button><span>{line.quantity}</span><button onClick={() => onQuantity(line.variantId, line.quantity + 1)} aria-label={`Add one ${line.product.name}`}><Plus size={13} /></button></div></div><strong className="line-total">₹{line.variant.price * line.quantity}</strong></article>)}</div><div className="drawer-bottom"><div className="subtotal-row"><span>Market subtotal</span><strong>₹{subtotal}</strong></div><p>Delivery charges and payment are confirmed with the market team.</p><button className="button button-forest full-button" onClick={() => setCheckout(true)}>Continue to details <ArrowRight size={16} /></button><button className="back-to-bag" onClick={onClose}>Continue browsing</button></div></>}</>}
  </aside></div>;
}

function OrdersView({ placedOrder, onShop }: { placedOrder: Order | null; onShop: () => void }) {
  const [orders, setOrders] = useState<Order[]>(placedOrder ? [placedOrder] : []);
  useEffect(() => { void api.listOrders().then(setOrders).catch(() => setOrders(placedOrder ? [placedOrder] : [])); }, [placedOrder]);
  return <main className="account-page"><p className="eyebrow">A note from the market</p><h1>Your order <em>history.</em></h1><p className="account-intro">Order requests and updates, gathered in one place.</p>{orders.length ? <div className="orders-table">{orders.map((order) => <article className="order-row" key={order.id}><div><small>ORDER REFERENCE</small><strong>{order.id}</strong></div><div><small>PLACED</small><span>{order.createdAt}</span></div><div><small>MARKET TOTAL</small><strong>₹{order.total}</strong></div><span className="order-state">{order.status}</span></article>)}</div> : <div className="empty-orders">No orders yet. Your first market visit starts here.</div>}<button className="button button-forest" onClick={onShop}>Return to the market <ArrowRight size={16} /></button></main>;
}

function AccountView({ user, onLogout, onShop }: { user: User | null; onLogout: () => void; onShop: () => void }) {
  return <main className="account-page"><p className="eyebrow">Your account</p><h1>Welcome, <em>{user?.name?.split(' ')[0] ?? 'guest'}.</em></h1><p className="account-intro">Your market details are kept together here.</p><div className="account-card"><span className="account-monogram">{user?.name?.slice(0, 1) ?? 'R'}</span><div><small>ACCOUNT EMAIL</small><strong>{user?.email ?? 'Not signed in'}</strong></div><button onClick={onLogout}>Sign out</button></div><button className="button button-forest" onClick={onShop}>Back to the market <ArrowRight size={16} /></button></main>;
}

function AuthView({ mode, onBack, onCreate, onAuthenticated }: { mode: 'login' | 'create'; onBack: () => void; onCreate: () => void; onAuthenticated: (user: User) => void }) {
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    if ((mode === 'create' && !name) || !email.includes('@')) {
      setMessage(mode === 'create' ? 'Enter a name and a valid email to continue in the demo.' : 'Enter a valid email to continue in the demo.');
      return;
    }
    setPending(true);
    setMessage('');
    try {
      const nextUser = mode === 'create' ? await api.createAccount(name, email) : await api.login(email);
      onAuthenticated(nextUser);
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : 'We could not complete that request.');
    } finally {
      setPending(false);
    }
  }
  return <main className="auth-page"><button className="back-link" onClick={onBack}>← Back to market</button><form className="auth-panel" onSubmit={(event) => void submit(event)}><p className="eyebrow">Demo account only</p><h1>{mode === 'create' ? <>Make room<br />at the table.</> : <>Welcome<br /><em>back.</em></>}</h1><p>This local preview does not authenticate users or save account details. Do not enter a password.</p>{mode === 'create' && <label>Your name<input name="name" autoComplete="name" required /></label>}<label>Email address<input name="email" type="email" autoComplete="email" required /></label>{message && <p className="form-error" role="alert">{message}</p>}<button className="button button-forest full-button" disabled={pending}>{pending ? 'One moment…' : mode === 'create' ? 'Continue in demo' : 'Continue as demo shopper'} <ArrowRight size={16} /></button><button className="auth-switch" type="button" onClick={onCreate}>{mode === 'create' ? 'Already tried the demo? Sign in' : 'New to the market? Create a demo profile'}</button></form></main>;
}

function ProductSkeleton() {
  return <div className="product-grid">{[1, 2, 3, 4].map((item) => <div className="product-skeleton" key={item}><span /><i /><i /><i /></div>)}</div>;
}

function EmptyCollection({ onReset }: { onReset: () => void }) {
  return <div className="empty-collection"><span><Search size={22} /></span><h3>Nothing found in this corner of the market.</h3><p>Try a different search or browse the full collection.</p><button className="text-link" onClick={onReset}>Clear filters <ArrowRight size={15} /></button></div>;
}

function PreviewSwitcher() {
  const states: PreviewDataState[] = ['data', 'loading', 'empty', 'error'];
  return <div className="preview-switcher" aria-label="Preview data state">{states.map((state) => <button key={state} onClick={() => setPreviewState(state)}>{state}</button>)}</div>;
}

function imageFallback(event: React.SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = 'true';
  image.src = `https://picsum.photos/seed/royal-luxe-market/900/700`;
}

function formatUnitPrice(variant: Variant): string | null {
  const match = variant.weight.match(/^(\d+(?:\.\d+)?)\s*(g|kg)$/i);
  if (!match) return null;
  const amount = Number(match[1]);
  const kilograms = match[2].toLowerCase() === 'kg' ? amount : amount / 1000;
  if (!Number.isFinite(kilograms) || kilograms <= 0) return null;
  return `₹${Math.round(variant.price / kilograms).toLocaleString('en-IN')}/kg`;
}
