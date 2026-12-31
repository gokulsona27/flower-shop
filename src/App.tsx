import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  HERO_IMAGE,
  PROCESS_STEPS,
  PRODUCTS,
  STORY_IMAGE,
  STUDIO_INFO,
  STUDIO_PILLARS,
  STUDIO_SERVICES,
  type CartItem,
  type CategoryId,
  type FloralProduct,
} from './data/catalog';
import { BotanicalImage } from './components/BotanicalImage';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { InquiryModal } from './components/InquiryModal';

const STORAGE_BAG_KEY = 'vervain_bag_v1';
const STORAGE_NEWSLETTER_KEY = 'vervain_dispatch_subscribed';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<FloralProduct | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState<string | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_NEWSLETTER_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BAG_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BAG_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!recentlyAddedId) return;
    const timer = window.setTimeout(() => setRecentlyAddedId(null), 1500);
    return () => window.clearTimeout(timer);
  }, [recentlyAddedId]);

  const bagCount = useMemo(
    () => bagItems.reduce((total, item) => total + item.quantity, 0),
    [bagItems],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = [
        product.name,
        product.categoryLabel,
        product.shortDescription,
        ...product.stems,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const addToBag = ({
    product,
    variantId,
    quantity,
    giftNote,
  }: {
    product: FloralProduct;
    variantId: string;
    quantity: number;
    giftNote: string;
  }) => {
    const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    const key = `${product.id}::${variant.id}::${giftNote}`;
    const unitPrice = product.basePrice + variant.priceDelta;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          variantId: variant.id,
          name: product.name,
          variantLabel: variant.label,
          unitPrice,
          quantity,
          image: product.image,
          giftNote,
        },
      ];
    });

    setRecentlyAddedId(product.id);
    setToastMessage(`Added ${product.name} to bag`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    try {
      localStorage.setItem(STORAGE_NEWSLETTER_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-hairline">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-2xl sm:text-[26px] font-medium tracking-tight text-ink whitespace-nowrap shrink-0"
          >
            {STUDIO_INFO.name}
          </a>

          {/* Zone 2: 4 single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm text-ink-muted"
          >
            <a
              href="#arrangements"
              className="hover:text-ink hover:underline underline-offset-4 decoration-hairline transition-colors whitespace-nowrap shrink-0"
            >
              Arrangements
            </a>
            <a
              href="#story"
              className="hover:text-ink hover:underline underline-offset-4 decoration-hairline transition-colors whitespace-nowrap shrink-0"
            >
              Story
            </a>
            <a
              href="#services"
              className="hover:text-ink hover:underline underline-offset-4 decoration-hairline transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#visit"
              className="hover:text-ink hover:underline underline-offset-4 decoration-hairline transition-colors whitespace-nowrap shrink-0"
            >
              Visit
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="px-4 h-10 bg-pine hover:bg-pine-hover text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              Bag ({bagCount})
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Storefront Hero Split */}
        <section className="border-b border-hairline">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-10 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-5 flex flex-col justify-center gap-6 py-2">
                <p className="text-xs text-ink-muted tracking-wide">
                  Portland, Oregon · Daily market stems
                </p>
                <h1 className="font-display text-[clamp(2.65rem,4.4vw,4rem)] font-normal leading-[1.06] tracking-[-0.015em] text-ink [text-wrap:balance]">
                  Seasonal stems, arranged each morning.
                </h1>
                <p className="text-[15px] sm:text-base leading-[1.65] text-ink-muted max-w-[46ch]">
                  A quiet neighborhood flower shop offering hand-tied bouquets, foam-free dining
                  centerpieces, and air-dried botanicals cut from regional farms in the Willamette
                  Valley.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <a
                    href="#arrangements"
                    className="inline-flex items-center justify-center gap-2 px-6 h-11 bg-pine hover:bg-pine-hover text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    Shop Arrangements
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#services"
                    className="text-sm font-medium text-ink underline underline-offset-4 decoration-hairline hover:decoration-ink transition-colors whitespace-nowrap shrink-0"
                  >
                    Subscriptions &amp; Events
                  </a>
                </div>
              </div>

              {/* Right Full-Height Editorial Photograph */}
              <div className="lg:col-span-7 flex">
                <BotanicalImage
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fallbackLabel="Vervain Seasonal Arrangement"
                  className="w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px] border border-hairline"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Studio Facts Strip */}
          <div className="border-t border-hairline bg-surface/60">
            <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {STUDIO_PILLARS.map((pillar) => (
                <div key={pillar.label} className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-ink">{pillar.label}</span>
                  <span className="text-xs text-ink-muted">{pillar.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection */}
        <section id="arrangements" className="scroll-mt-20 border-b border-hairline">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 lg:py-24 flex flex-col gap-10">
            {/* Heading + Filter Toolbar */}
            <div className="flex flex-col gap-6 pb-8 border-b border-hairline">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs text-ink-muted">Daily Collection</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-ink">
                    Today&apos;s Arrangements
                  </h2>
                </div>
                <p className="text-sm text-ink-muted max-w-[44ch]">
                  Every arrangement is tied to order using the freshest stems in our cellar. Select
                  any piece to choose a vessel or add a handwritten card.
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
                {/* Interactive Segmented Category Filter */}
                <div
                  role="tablist"
                  aria-label="Filter arrangements by category"
                  className="flex items-center gap-1 p-1 bg-surface border border-hairline overflow-x-auto max-w-full"
                >
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category.id;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`px-3.5 h-9 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-canvas text-ink border border-hairline'
                            : 'text-ink-muted hover:text-ink border border-transparent'
                        }`}
                      >
                        {category.label}
                      </button>
                    );
                  })}
                </div>

                {/* Search Input */}
                <div className="relative w-full lg:w-72 shrink-0">
                  <Search
                    className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search flowers or stems..."
                    aria-label="Search arrangements"
                    className="w-full h-11 pl-9 pr-9 text-sm bg-canvas border border-hairline text-ink placeholder:text-ink-muted/75 focus:border-pine"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Product Grid — 2-Column Gallery Showcase */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
                {filteredProducts.map((product) => {
                  const isAdded = recentlyAddedId === product.id;
                  return (
                    <article key={product.id} className="group flex flex-col gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="w-full text-left cursor-pointer focus-visible:outline-pine"
                        aria-label={`View details for ${product.name}`}
                      >
                        <BotanicalImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackLabel={product.name}
                          className="w-full aspect-[4/3] border border-hairline"
                          imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                        />
                      </button>

                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-xs text-ink-muted">
                            {product.categoryLabel}
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            {product.stemCount} stems
                          </span>
                          <span className="text-[15px] font-medium text-ink tabular-nums">
                            ${product.basePrice}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-left cursor-pointer"
                        >
                          <h3 className="font-display text-2xl sm:text-[26px] font-normal text-ink group-hover:underline underline-offset-4 decoration-hairline transition-colors">
                            {product.name}
                          </h3>
                        </button>

                        <p className="text-sm leading-relaxed text-ink-muted max-w-[54ch]">
                          {product.shortDescription}
                        </p>

                        <div className="flex items-center justify-between gap-4 pt-2 mt-1 border-t border-hairline">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="text-xs font-medium text-ink hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                          >
                            Select Vessel &amp; Details
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              addToBag({
                                product,
                                variantId: product.variants[0].id,
                                quantity: 1,
                                giftNote: '',
                              })
                            }
                            className={`inline-flex items-center gap-1.5 px-4 h-9 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isAdded
                                ? 'bg-pine border-pine text-white'
                                : 'bg-canvas border-hairline text-ink hover:border-pine hover:bg-surface'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                Added
                              </>
                            ) : (
                              'Quick Add'
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="py-16 text-center flex flex-col items-center gap-4 border border-hairline bg-surface/40">
                <p className="font-display text-2xl text-ink">No matching arrangements found</p>
                <p className="text-sm text-ink-muted">
                  Try clearing your search or switching back to all seasonal arrangements.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-5 h-10 bg-pine hover:bg-pine-hover text-white text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Studio Story & Process */}
        <section id="story" className="scroll-mt-20 border-b border-hairline">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
              <div className="lg:col-span-6 flex">
                <BotanicalImage
                  src={STORY_IMAGE.src}
                  alt={STORY_IMAGE.alt}
                  fallbackLabel="The Vervain Worktable"
                  className="w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px] border border-hairline"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center gap-8">
                <div className="flex flex-col gap-3">
                  <span className="text-xs text-ink-muted">Our Approach</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-ink leading-[1.15] [text-wrap:balance]">
                    Restrained compositions shaped by the week&apos;s harvest.
                  </h2>
                  <p className="text-[15px] leading-[1.65] text-ink-muted max-w-[54ch]">
                    We work with small plots rather than year-round imports, letting stem curve,
                    scent, and natural season determine every arrangement that leaves the bench.
                  </p>
                </div>

                <ol className="divide-y divide-hairline border-t border-b border-hairline">
                  {PROCESS_STEPS.map((step) => (
                    <li key={step.number} className="py-5 flex gap-5">
                      <span className="text-xs font-medium text-ink-muted tabular-nums pt-1 shrink-0 w-7">
                        {step.number}
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-base font-medium text-ink font-sans">{step.title}</h3>
                        <p className="text-sm leading-relaxed text-ink-muted">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3B: Seasonal Services */}
        <section id="services" className="scroll-mt-20 border-b border-hairline bg-surface/50">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 lg:py-24 flex flex-col gap-10">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="text-xs text-ink-muted">Beyond the Daily Counter</span>
              <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-ink">
                Subscriptions, Events &amp; Classes
              </h2>
            </div>

            <div className="divide-y divide-hairline border-t border-b border-hairline">
              {STUDIO_SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center"
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="text-xs text-ink-muted tabular-nums shrink-0">
                      {service.index}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <h3 className="font-display text-2xl font-normal text-ink">
                        {service.title}
                      </h3>
                      <span className="text-xs text-ink-muted">{service.cadence}</span>
                    </div>
                  </div>
                  <p className="md:col-span-6 text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                  <div className="md:col-span-2 md:flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => setInquiryTopic(service.inquiryTopic)}
                      className="px-5 h-10 bg-canvas border border-hairline hover:border-pine text-xs font-medium text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {service.ctaLabel}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Section 4: Visit & Footer */}
      <footer id="visit" className="scroll-mt-20 bg-canvas">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-hairline">
            {/* Address & Contact */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <span className="font-display text-2xl text-ink">{STUDIO_INFO.name}</span>
              <div className="text-sm leading-relaxed text-ink-muted space-y-1">
                <p>{STUDIO_INFO.address}</p>
                <p>{STUDIO_INFO.phone}</p>
                <p>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="hover:text-ink underline underline-offset-4 decoration-hairline"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <h3 className="text-xs font-medium text-ink font-sans">Studio Hours</h3>
              <dl className="space-y-2 text-sm">
                {STUDIO_INFO.hours.map((entry) => (
                  <div key={entry.days} className="flex items-center justify-between gap-4 max-w-xs">
                    <dt className="text-ink-muted">{entry.days}</dt>
                    <dd className="text-ink tabular-nums whitespace-nowrap">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Seasonal Dispatch Newsletter */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <h3 className="text-xs font-medium text-ink font-sans">Seasonal Dispatch</h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                A brief monthly note announcing new local stems and open workshop seats.
              </p>

              {newsletterSubscribed ? (
                <p className="text-sm text-pine font-medium flex items-center gap-2 py-2">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Subscribed to the monthly dispatch.
                </p>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2">
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Email address for seasonal newsletter"
                      className="flex-1 min-w-0 h-10 px-3 text-sm bg-canvas border border-hairline text-ink placeholder:text-ink-muted/75 focus:border-pine"
                    />
                    <button
                      type="submit"
                      className="px-5 h-10 bg-pine hover:bg-pine-hover text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Join
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="text-xs text-[#7F2F28]">{newsletterError}</p>
                  )}
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-muted">
            <p>© {new Date().getFullYear()} Vervain Floral Studio · Portland, Oregon</p>
            <div className="flex items-center gap-6">
              <a href="#arrangements" className="hover:text-ink transition-colors whitespace-nowrap">
                Arrangements
              </a>
              <a href="#story" className="hover:text-ink transition-colors whitespace-nowrap">
                Story
              </a>
              <a href="#services" className="hover:text-ink transition-colors whitespace-nowrap">
                Services
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Subtle Bottom Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-4 px-5 py-3 bg-ink text-white text-sm border border-ink"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setBagOpen(true);
            }}
            className="text-xs font-medium underline underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Interactive Modals & Drawers */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={addToBag}
      />

      <CartDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      <InquiryModal topic={inquiryTopic} onClose={() => setInquiryTopic(null)} />
    </div>
  );
}
