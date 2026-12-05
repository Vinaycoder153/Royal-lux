import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  Activity, ArrowDownToLine, ArrowRight, Bell, Boxes, ChevronDown, CircleAlert,
  ClipboardList, FilePlus2, Filter, LayoutDashboard, Leaf, MapPin, Package,
  Pencil, Plus, Search, Settings2, SlidersHorizontal, X,
} from 'lucide-react';

type Section = 'inventory' | 'products' | 'lots' | 'orders' | 'settings';
type InventoryItem = {
  id: string;
  product: string;
  sku: string;
  variant: string;
  category: string;
  location: string;
  lot: string;
  onHand: number;
  reserved: number;
  useBy: string;
};
type ProductItem = { id: string; sku: string; name: string; category: string; variants: number; price: number; state: 'Listed' | 'Draft' };
type LotItem = { id: string; product: string; location: string; packedOn: string; useBy: string; quantity: number; status: 'Active' | 'Review' | 'Depleted' };
type OrderItem = { id: string; date: string; customer: string; items: number; total: number; status: 'Processing' | 'Ready for dispatch' | 'Delivered' };

const initialInventory: InventoryItem[] = [
  { id: 'stock-1', product: 'Chicken Breast (Boneless)', sku: 'CHK-BR-500', variant: '500 g · Boneless', category: 'Chicken', location: 'Central', lot: 'LOT-2601-A', onHand: 24, reserved: 6, useBy: '08 Dec 2026' },
  { id: 'stock-2', product: 'Chicken Curry Cut', sku: 'CHK-CC-500', variant: '500 g · Curry cut', category: 'Chicken', location: 'Central', lot: 'LOT-2601-B', onHand: 12, reserved: 9, useBy: '07 Dec 2026' },
  { id: 'stock-3', product: 'Goat Curry Cut', sku: 'GOT-CC-500', variant: '500 g · Curry cut', category: 'Goat', location: 'Central', lot: 'LOT-2601-C', onHand: 8, reserved: 0, useBy: '09 Dec 2026' },
  { id: 'stock-4', product: 'Fresh Fish Fillet', sku: 'SEA-FF-500', variant: '500 g · Fillet', category: 'Seafood', location: 'Northside', lot: 'LOT-2602-A', onHand: 16, reserved: 4, useBy: '06 Dec 2026' },
  { id: 'stock-5', product: 'Atlantic Salmon Cut', sku: 'SEA-SAL-300', variant: '300 g · Skin-on', category: 'Seafood', location: 'Central', lot: 'LOT-2602-B', onHand: 11, reserved: 2, useBy: '06 Dec 2026' },
  { id: 'stock-6', product: 'Herb Roast Chicken Kit', sku: 'RTC-HCK-700', variant: '700 g · Family kit', category: 'Ready to cook', location: 'Northside', lot: 'LOT-2602-C', onHand: 9, reserved: 1, useBy: '08 Dec 2026' },
];

const initialProducts: ProductItem[] = [
  { id: 'prd-1', sku: 'CHK-BR', name: 'Chicken Breast (Boneless)', category: 'Chicken', variants: 2, price: 259, state: 'Listed' },
  { id: 'prd-2', sku: 'CHK-CC', name: 'Chicken Curry Cut', category: 'Chicken', variants: 2, price: 189, state: 'Listed' },
  { id: 'prd-3', sku: 'GOT-CC', name: 'Goat Curry Cut', category: 'Goat', variants: 1, price: 449, state: 'Listed' },
  { id: 'prd-4', sku: 'SEA-FF', name: 'Fresh Fish Fillet', category: 'Seafood', variants: 1, price: 329, state: 'Listed' },
  { id: 'prd-5', sku: 'SEA-SAL', name: 'Atlantic Salmon Cut', category: 'Seafood', variants: 1, price: 549, state: 'Listed' },
  { id: 'prd-6', sku: 'RTC-HCK', name: 'Herb Roast Chicken Kit', category: 'Ready to cook', variants: 1, price: 499, state: 'Listed' },
];

const initialLots: LotItem[] = [
  { id: 'LOT-2601-A', product: 'Chicken Breast (Boneless)', location: 'Central', packedOn: '05 Dec 2026', useBy: '08 Dec 2026', quantity: 24, status: 'Active' },
  { id: 'LOT-2601-B', product: 'Chicken Curry Cut', location: 'Central', packedOn: '05 Dec 2026', useBy: '07 Dec 2026', quantity: 12, status: 'Review' },
  { id: 'LOT-2601-C', product: 'Goat Curry Cut', location: 'Central', packedOn: '04 Dec 2026', useBy: '09 Dec 2026', quantity: 8, status: 'Active' },
  { id: 'LOT-2602-A', product: 'Fresh Fish Fillet', location: 'Northside', packedOn: '05 Dec 2026', useBy: '06 Dec 2026', quantity: 16, status: 'Review' },
];

const initialOrders: OrderItem[] = [
  { id: 'ORD-26041', date: '05 Dec 2026 · 10:42', customer: 'Aarav Mehta', items: 1, total: 259, status: 'Processing' },
  { id: 'ORD-26042', date: '05 Dec 2026 · 09:16', customer: 'Mira Shah', items: 2, total: 638, status: 'Ready for dispatch' },
  { id: 'ORD-26043', date: '04 Dec 2026 · 18:31', customer: 'Dev Patel', items: 1, total: 518, status: 'Delivered' },
];

const navigation: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'lots', label: 'Batches & lots', icon: ClipboardList },
  { id: 'orders', label: 'Orders', icon: Activity },
  { id: 'settings', label: 'Settings', icon: Settings2 },
];

const sectionTitles: Record<Section, { eyebrow: string; title: string; detail: string }> = {
  inventory: { eyebrow: 'MARKET OPERATIONS', title: 'Location inventory', detail: 'Keep a clear view of stock across your counters.' },
  products: { eyebrow: 'THE CATALOGUE', title: 'Products & cuts', detail: 'The current market edit, ready for a closer look.' },
  lots: { eyebrow: 'TRACEABILITY', title: 'Batches & lots', detail: 'Track packed dates, use-by dates and location quantities.' },
  orders: { eyebrow: 'CUSTOMER SERVICE', title: 'Market orders', detail: 'Review requests and their latest fulfilment status.' },
  settings: { eyebrow: 'PREFERENCES', title: 'Market settings', detail: 'A few practical defaults for the operations team.' },
};

export default function App() {
  const [section, setSection] = useState<Section>('inventory');
  const [inventory, setInventory] = useState(initialInventory);
  const [products, setProducts] = useState(initialProducts);
  const [lots, setLots] = useState(initialLots);
  const [orders] = useState(initialOrders);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('All locations');
  const [statusFilter, setStatusFilter] = useState('All stock');
  const [dialog, setDialog] = useState<'adjust' | 'product' | 'lot' | null>(null);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [toast, setToast] = useState('');
  const [threshold, setThreshold] = useState(() => Number(localStorage.getItem('royal-restock-threshold') ?? 5));

  const lowStock = inventory.filter((item) => item.onHand - item.reserved <= threshold);
  const filteredInventory = useMemo(() => inventory.filter((item) => {
    const matchesSearch = `${item.product} ${item.sku} ${item.lot}`.toLowerCase().includes(search.toLowerCase());
    const matchesLocation = location === 'All locations' || item.location === location;
    const available = item.onHand - item.reserved;
    const matchesStatus = statusFilter === 'All stock' || (statusFilter === 'Low stock' ? available <= threshold : available > threshold);
    return matchesSearch && matchesLocation && matchesStatus;
  }), [inventory, search, location, statusFilter, threshold]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  }

  function exportInventory() {
    const rows = [['SKU', 'Product', 'Variant', 'Location', 'Lot', 'On hand', 'Reserved', 'Available'], ...filteredInventory.map((item) => [item.sku, item.product, item.variant, item.location, item.lot, String(item.onHand), String(item.reserved), String(item.onHand - item.reserved)])];
    const csv = rows.map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'royal-luxe-inventory.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Inventory export prepared');
  }

  function submitAdjustment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingItem) return;
    const values = new FormData(event.currentTarget);
    const delta = Number(values.get('quantityDelta'));
    if (!Number.isInteger(delta) || delta === 0 || editingItem.onHand + delta < editingItem.reserved) return;
    setInventory((current) => current.map((item) => item.id === editingItem.id ? { ...item, onHand: item.onHand + delta } : item));
    setDialog(null);
    setEditingItem(null);
    showToast(`Stock adjusted for ${editingItem.product}`);
  }

  function submitProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get('name') ?? '').trim();
    const category = String(values.get('category') ?? 'Chicken');
    const price = Number(values.get('price'));
    if (!name || !Number.isFinite(price) || price <= 0) return;
    const sku = `NEW-${String(products.length + 1).padStart(3, '0')}`;
    setProducts((current) => [{ id: sku, sku, name, category, variants: 1, price, state: 'Draft' }, ...current]);
    setDialog(null);
    showToast(`${name} added as a draft`);
  }

  function submitLot(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const item = inventory.find((entry) => entry.id === values.get('inventoryId'));
    const quantity = Number(values.get('quantity'));
    const packedOn = String(values.get('packedOn') ?? '');
    const useBy = String(values.get('useBy') ?? '');
    if (!item || quantity <= 0 || !packedOn || !useBy || useBy < packedOn) return;
    const lotId = `LOT-${String(Date.now()).slice(-6)}`;
    setLots((current) => [{ id: lotId, product: item.product, location: item.location, packedOn, useBy, quantity, status: 'Active' }, ...current]);
    setDialog(null);
    showToast(`${lotId} added to ${item.location}`);
  }

  function selectNavigation(next: Section) {
    setSection(next);
    setSearch('');
    setStatusFilter('All stock');
  }

  const page = sectionTitles[section];

  return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <button className="admin-brand" onClick={() => selectNavigation('inventory')} aria-label="Royal Luxe operations home">
          <span className="admin-seal">RL</span>
          <span><strong>ROYAL LUXE</strong><small>MARKET OPERATIONS</small></span>
        </button>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="admin-nav" aria-label="Operations workspace">
          {navigation.map(({ id, label, icon: Icon }) => <button key={id} className={section === id ? 'admin-nav-item active' : 'admin-nav-item'} onClick={() => selectNavigation(id)} aria-current={section === id ? 'page' : undefined}><Icon size={17} strokeWidth={1.7} /><span>{label}</span>{id === 'inventory' && lowStock.length > 0 && <span className="nav-count">{lowStock.length}</span>}</button>)}
        </nav>
        <div className="sidebar-bottom"><span className="sidebar-status"><i /> LOCAL WORKSPACE</span><div className="operator"><span className="operator-avatar">AM</span><span><strong>Aarav Mehta</strong><small>Operations lead</small></span><ChevronDown size={14} /></div></div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="breadcrumbs"><span>Royal Luxe</span><span>/</span><strong>{navigation.find((item) => item.id === section)?.label}</strong></div>
          <div className="topbar-right"><span className="market-chip"><MapPin size={14} /> Central & Northside</span><button className="admin-icon-button" aria-label="Notifications" onClick={() => showToast(`${lowStock.length} stock items need attention`)}><Bell size={17} /><i /></button><span className="topbar-date">{new Date().toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' })}</span></div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div><p className="admin-eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p className="page-description">{page.detail}</p></div>
            <div className="heading-actions">{section === 'inventory' && <><button className="admin-button outline" onClick={exportInventory}><ArrowDownToLine size={15} /> Export CSV</button><button className="admin-button primary" onClick={() => { setEditingItem(filteredInventory[0] ?? inventory[0]); setDialog('adjust'); }}><SlidersHorizontal size={15} /> Adjust stock</button></>}{section === 'products' && <button className="admin-button primary" onClick={() => setDialog('product')}><Plus size={16} /> Add product</button>}{section === 'lots' && <button className="admin-button primary" onClick={() => setDialog('lot')}><FilePlus2 size={15} /> Record a lot</button>}</div>
          </section>

          {section === 'inventory' && <InventoryView inventory={inventory} filtered={filteredInventory} lowStock={lowStock} search={search} setSearch={setSearch} location={location} setLocation={setLocation} statusFilter={statusFilter} setStatusFilter={setStatusFilter} threshold={threshold} onAdjust={(item) => { setEditingItem(item); setDialog('adjust'); }} onLowStock={() => setStatusFilter(statusFilter === 'Low stock' ? 'All stock' : 'Low stock')} />}
          {section === 'products' && <ProductsView products={products} search={search} setSearch={setSearch} />}
          {section === 'lots' && <LotsView lots={lots} search={search} setSearch={setSearch} />}
          {section === 'orders' && <OrdersView orders={orders} search={search} setSearch={setSearch} />}
          {section === 'settings' && <SettingsView threshold={threshold} setThreshold={(value) => { setThreshold(value); localStorage.setItem('royal-restock-threshold', String(value)); }} />}

          <footer className="admin-footer"><span>Royal Luxe · Market operations</span><span>Local data preview · Changes are stored for this session</span></footer>
        </div>
      </main>

      {dialog && <AdminDialog mode={dialog} inventory={inventory} item={editingItem} onClose={() => { setDialog(null); setEditingItem(null); }} onAdjustment={submitAdjustment} onProduct={submitProduct} onLot={submitLot} />}
      {toast && <div className="admin-toast" role="status"><Activity size={15} />{toast}</div>}
    </div>
  );
}

function InventoryView({ inventory, filtered, lowStock, search, setSearch, location, setLocation, statusFilter, setStatusFilter, threshold, onAdjust, onLowStock }: {
  inventory: InventoryItem[];
  filtered: InventoryItem[];
  lowStock: InventoryItem[];
  search: string;
  setSearch: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  threshold: number;
  onAdjust: (item: InventoryItem) => void;
  onLowStock: () => void;
}) {
  const totalOnHand = inventory.reduce((sum, item) => sum + item.onHand, 0);
  const totalAvailable = inventory.reduce((sum, item) => sum + item.onHand - item.reserved, 0);
  const locationCount = new Set(inventory.map((item) => item.location)).size;
  return <>
    <section className="admin-metrics" aria-label="Inventory overview">
      <Metric label="UNITS ON HAND" value={totalOnHand} detail="Across all active locations" icon={<Boxes size={16} />} />
      <Metric label="AVAILABLE TO SELL" value={totalAvailable} detail={`${inventory.reduce((sum, item) => sum + item.reserved, 0)} units reserved`} icon={<Package size={16} />} />
      <Metric label="LOW STOCK" value={lowStock.length} detail={`At or below ${threshold} available`} icon={<CircleAlert size={16} />} warning={lowStock.length > 0} />
      <Metric label="ACTIVE LOCATIONS" value={locationCount} detail="Central · Northside" icon={<MapPin size={16} />} />
    </section>

    {lowStock.length > 0 && <button className="restock-banner" onClick={onLowStock}><span className="restock-icon"><CircleAlert size={17} /></span><span><strong>{lowStock.length} item{lowStock.length === 1 ? '' : 's'} need a closer look</strong><small>{lowStock.slice(0, 2).map((item) => item.product).join(' · ')}</small></span><span className="restock-action">{statusFilter === 'Low stock' ? 'Clear filter' : 'Review low stock'} <ArrowRight size={14} /></span></button>}

    <section className="inventory-section" aria-labelledby="inventory-table-title">
      <div className="section-toolbar"><div><h2 id="inventory-table-title">Stock by location</h2><p>{filtered.length} inventory lines · Updated just now</p></div><div className="table-controls"><label className="admin-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Search product, SKU or lot" aria-label="Search inventory" /></label><label className="select-control"><Filter size={14} /><select value={location} onChange={(event) => setLocation(event.currentTarget.value)} aria-label="Filter by location"><option>All locations</option><option>Central</option><option>Northside</option></select><ChevronDown size={13} /></label><label className="select-control status-select"><select value={statusFilter} onChange={(event) => setStatusFilter(event.currentTarget.value)} aria-label="Filter by stock status"><option>All stock</option><option>Low stock</option><option>Healthy stock</option></select><ChevronDown size={13} /></label></div></div>
      <div className="table-scroll"><table className="ops-table" aria-label="Inventory by location"><thead><tr><th>PRODUCT</th><th>LOCATION</th><th>LOT / USE BY</th><th>ON HAND</th><th>RESERVED</th><th>AVAILABLE</th><th>STATUS</th><th><span className="visually-hidden">Actions</span></th></tr></thead><tbody>{filtered.map((item) => { const available = item.onHand - item.reserved; const isLow = available <= threshold; return <tr key={item.id}><td><div className="table-product"><span className={`product-swatch swatch-${item.category.toLowerCase().replaceAll(' ', '-')}`}><Leaf size={15} /></span><span><strong>{item.product}</strong><small>{item.sku} · {item.variant}</small></span></div></td><td><span className="location-cell"><MapPin size={12} />{item.location}</span></td><td><span className="lot-cell">{item.lot}</span><small className="useby-cell">Use by {item.useBy}</small></td><td className="number-cell">{item.onHand}<small>packs</small></td><td className="number-cell muted-cell">{item.reserved}<small>packs</small></td><td className={`number-cell ${isLow ? 'number-warning' : ''}`}>{available}<small>packs</small></td><td><StockStatus low={isLow} /></td><td><button className="row-action" aria-label={`Adjust ${item.product}`} title="Adjust stock" onClick={() => onAdjust(item)}><Pencil size={14} /></button></td></tr>; })}</tbody></table>{filtered.length === 0 && <EmptyTable onReset={() => { setSearch(''); setLocation('All locations'); setStatusFilter('All stock'); }} />}</div>
      <div className="table-footnote"><span><i className="legend-dot healthy" />Healthy stock</span><span><i className="legend-dot warning" />Review when available reaches {threshold} packs</span><span>Availability = on hand − reserved</span></div>
    </section>
  </>;
}

function ProductsView({ products, search, setSearch }: { products: ProductItem[]; search: string; setSearch: (value: string) => void }) {
  const visible = products.filter((item) => `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(search.toLowerCase()));
  return <section className="inventory-section"><div className="section-toolbar"><div><h2>Market catalogue</h2><p>{products.length} products · {products.reduce((sum, product) => sum + product.variants, 0)} sellable variants</p></div><label className="admin-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Search products or SKU" aria-label="Search products" /></label></div><div className="table-scroll"><table className="ops-table" aria-label="Product catalogue"><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>VARIANTS</th><th>STARTING PRICE</th><th>LISTING</th><th>SKU</th></tr></thead><tbody>{visible.map((product) => <tr key={product.id}><td><div className="table-product"><span className="product-swatch"><Package size={15} /></span><span><strong>{product.name}</strong><small>Fresh market selection</small></span></div></td><td>{product.category}</td><td>{product.variants}</td><td className="price-cell">₹{product.price}</td><td><span className={`listing-state ${product.state === 'Draft' ? 'draft' : ''}`}><i />{product.state}</span></td><td className="lot-cell">{product.sku}</td></tr>)}</tbody></table>{visible.length === 0 && <EmptyTable onReset={() => setSearch('')} />}</div></section>;
}

function LotsView({ lots, search, setSearch }: { lots: LotItem[]; search: string; setSearch: (value: string) => void }) {
  const visible = lots.filter((item) => `${item.id} ${item.product} ${item.location}`.toLowerCase().includes(search.toLowerCase()));
  return <section className="inventory-section"><div className="section-toolbar"><div><h2>Traceability register</h2><p>{lots.length} recorded lots · Dates shown as entered</p></div><label className="admin-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Search lot or product" aria-label="Search lots" /></label></div><div className="table-scroll"><table className="ops-table" aria-label="Batches and lots"><thead><tr><th>LOT REFERENCE</th><th>PRODUCT</th><th>LOCATION</th><th>PACKED ON</th><th>USE BY</th><th>QUANTITY</th><th>STATUS</th></tr></thead><tbody>{visible.map((lot) => <tr key={lot.id}><td className="lot-cell">{lot.id}</td><td><strong>{lot.product}</strong></td><td><span className="location-cell"><MapPin size={12} />{lot.location}</span></td><td>{lot.packedOn}</td><td className={lot.status === 'Review' ? 'number-warning' : ''}>{lot.useBy}</td><td className="number-cell">{lot.quantity}<small>packs</small></td><td><span className={`lot-state ${lot.status.toLowerCase()}`}><i />{lot.status}</span></td></tr>)}</tbody></table>{visible.length === 0 && <EmptyTable onReset={() => setSearch('')} />}</div></section>;
}

function OrdersView({ orders, search, setSearch }: { orders: OrderItem[]; search: string; setSearch: (value: string) => void }) {
  const visible = orders.filter((order) => `${order.id} ${order.customer} ${order.status}`.toLowerCase().includes(search.toLowerCase()));
  return <section className="inventory-section"><div className="section-toolbar"><div><h2>Recent order requests</h2><p>{orders.length} recent orders · Payment and delivery are confirmed separately</p></div><label className="admin-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Search order or customer" aria-label="Search orders" /></label></div><div className="table-scroll"><table className="ops-table" aria-label="Recent orders"><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>PLACED</th><th>LINES</th><th>MARKET TOTAL</th><th>STATUS</th></tr></thead><tbody>{visible.map((order) => <tr key={order.id}><td className="lot-cell">{order.id}</td><td><strong>{order.customer}</strong></td><td>{order.date}</td><td>{order.items}</td><td className="price-cell">₹{order.total}</td><td><OrderStatus status={order.status} /></td></tr>)}</tbody></table>{visible.length === 0 && <EmptyTable onReset={() => setSearch('')} />}</div></section>;
}

function SettingsView({ threshold, setThreshold }: { threshold: number; setThreshold: (value: number) => void }) {
  return <section className="settings-section"><div className="settings-heading"><p className="admin-eyebrow">PRACTICAL DEFAULTS</p><h2>Make the workspace<br />work for <em>you.</em></h2><p>These preferences are saved in this browser for the local preview.</p></div><div className="setting-row"><div><strong>Low-stock review threshold</strong><small>Flag inventory when sellable packs reach this number.</small></div><label className="threshold-control"><input type="number" min="1" max="99" value={threshold} onChange={(event) => setThreshold(Math.max(1, Number(event.currentTarget.value)))} /><span>packs</span></label></div><div className="setting-row"><div><strong>Market locations</strong><small>Locations currently included in this workspace.</small></div><span className="setting-value">Central · Northside</span></div><div className="setting-row"><div><strong>Workspace data</strong><small>Preview changes remain in memory until the app reloads.</small></div><span className="setting-value"><Activity size={14} /> Local preview</span></div></section>;
}

function AdminDialog({ mode, inventory, item, onClose, onAdjustment, onProduct, onLot }: { mode: 'adjust' | 'product' | 'lot'; inventory: InventoryItem[]; item: InventoryItem | null; onClose: () => void; onAdjustment: (event: FormEvent<HTMLFormElement>) => void; onProduct: (event: FormEvent<HTMLFormElement>) => void; onLot: (event: FormEvent<HTMLFormElement>) => void }) {
  const title = mode === 'adjust' ? 'Adjust stock' : mode === 'product' ? 'Add a market product' : 'Record a product lot';
  const descriptions = { adjust: 'Record a reasoned change to on-hand quantity.', product: 'Add a draft item to the local catalogue preview.', lot: 'Record location and date details for traceability.' };
  const submit = mode === 'adjust' ? onAdjustment : mode === 'product' ? onProduct : onLot;
  return <div className="dialog-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><form className="admin-dialog" onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="dialog-title"><header><div><p className="admin-eyebrow">ROYAL LUXE OPERATIONS</p><h2 id="dialog-title">{title}</h2><p>{descriptions[mode]}</p></div><button type="button" className="dialog-close" onClick={onClose} aria-label="Close dialog"><X size={18} /></button></header>
    {mode === 'adjust' && item && <><div className="dialog-product"><span className="product-swatch"><Package size={15} /></span><span><strong>{item.product}</strong><small>{item.variant} · {item.location} · {item.lot}</small></span><span className="dialog-current">{item.onHand} on hand</span></div><label className="admin-field">Quantity change<input name="quantityDelta" type="number" step="1" placeholder="e.g. 6 or -2" required autoFocus /><small>Use a positive number to receive stock or a negative number to reduce it.</small></label><label className="admin-field">Reason<select name="reason" required><option value="">Choose a reason</option><option>Received from supplier</option><option>Quality review</option><option>Damaged or expired</option><option>Stock count correction</option></select></label></>}
    {mode === 'product' && <><label className="admin-field">Product name<input name="name" placeholder="e.g. Market herb chicken" required autoFocus /></label><label className="admin-field">Category<select name="category"><option>Chicken</option><option>Goat</option><option>Seafood</option><option>Fruits</option><option>Vegetables</option><option>Pantry</option><option>Ready to cook</option></select></label><label className="admin-field">Starting price<input name="price" type="number" min="1" step="1" placeholder="₹" required /></label></>}
    {mode === 'lot' && <><label className="admin-field">Product & location<select name="inventoryId" required><option value="">Choose inventory line</option>{inventory.map((entry) => <option key={entry.id} value={entry.id}>{entry.product} · {entry.location}</option>)}</select></label><label className="admin-field">Packed on<input name="packedOn" type="date" required /></label><label className="admin-field">Use by<input name="useBy" type="date" required /></label><label className="admin-field">Initial quantity<input name="quantity" type="number" min="1" step="1" required /></label></>}
    <footer><button type="button" className="admin-button outline" onClick={onClose}>Cancel</button><button className="admin-button primary" type="submit">{mode === 'adjust' ? 'Save adjustment' : mode === 'product' ? 'Create draft' : 'Record lot'} <ArrowRight size={14} /></button></footer>
  </form></div>;
}

function Metric({ label, value, detail, icon, warning = false }: { label: string; value: number; detail: string; icon: ReactNode; warning?: boolean }) {
  return <article className={`admin-metric ${warning ? 'metric-warning' : ''}`}><div className="metric-top"><span>{label}</span><span className="metric-icon">{icon}</span></div><strong>{value}</strong><small>{detail}</small></article>;
}

function StockStatus({ low }: { low: boolean }) {
  return <span className={`stock-status ${low ? 'low' : 'healthy'}`}><i />{low ? 'Low stock' : 'In stock'}</span>;
}

function OrderStatus({ status }: { status: OrderItem['status'] }) {
  const className = status === 'Delivered' ? 'delivered' : status === 'Ready for dispatch' ? 'ready' : 'processing';
  return <span className={`order-status ${className}`}><i />{status}</span>;
}

function EmptyTable({ onReset }: { onReset: () => void }) {
  return <div className="empty-table"><Search size={19} /><strong>No matching records</strong><span>Try another search or clear the current filter.</span><button onClick={onReset}>Clear filters</button></div>;
}
