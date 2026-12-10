// ─────────────────────────────────────────────
// 1. The Proxy pattern - provide a stand-in object
//    with the same interface as the real one, so it
//    can control access to it (caching, access checks,
//    lazy loading) without the client noticing
// ─────────────────────────────────────────────
interface ProductCatalog {
  findPrice(productId: string): number;
}

// ─────────────────────────────────────────────
// 2. The real subject - does the expensive work
//    (here, pretending to call a remote service)
// ─────────────────────────────────────────────
class RemoteProductCatalog implements ProductCatalog {
  private prices: Record<string, number> = { book: 12, pen: 2 };

  findPrice(productId: string): number {
    console.log(`  [remote] fetching price for ${productId}`);
    return this.prices[productId] ?? 0;
  }
}

// ─────────────────────────────────────────────
// 3. A caching proxy - same interface, but it
//    only calls the real subject on a cache miss
// ─────────────────────────────────────────────
class CachingCatalogProxy implements ProductCatalog {
  private cache = new Map<string, number>();

  constructor(private real: ProductCatalog) {}

  findPrice(productId: string): number {
    const cached = this.cache.get(productId);
    if (cached !== undefined) {
      console.log(`  [cache] hit for ${productId}`);
      return cached;
    }

    const price = this.real.findPrice(productId);
    this.cache.set(productId, price);
    return price;
  }
}

// ─────────────────────────────────────────────
// 4. An access-checking proxy - rejects calls
//    before they ever reach the real subject
// ─────────────────────────────────────────────
class AccessCheckedCatalogProxy implements ProductCatalog {
  constructor(
    private real: ProductCatalog,
    private canRead: boolean,
  ) {}

  findPrice(productId: string): number {
    if (!this.canRead) {
      throw new Error("Access denied: cannot read prices");
    }
    return this.real.findPrice(productId);
  }
}

// ─────────────────────────────────────────────
// 5. Client code only sees ProductCatalog, so the
//    caching proxy can be used exactly like the real thing
// ─────────────────────────────────────────────
const catalog = new CachingCatalogProxy(new RemoteProductCatalog());

console.log(`book: ${catalog.findPrice("book")}`);
console.log(`book: ${catalog.findPrice("book")}`);

// ─────────────────────────────────────────────
// 6. Proxies can be stacked - the access check
//    wraps the caching proxy, which wraps the real subject
// ─────────────────────────────────────────────
const guest = new AccessCheckedCatalogProxy(catalog, false);
try {
  guest.findPrice("pen");
} catch (error) {
  console.log((error as Error).message);
}

const member = new AccessCheckedCatalogProxy(catalog, true);
console.log(`pen: ${member.findPrice("pen")}`);
