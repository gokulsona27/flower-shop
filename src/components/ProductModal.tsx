import { useEffect, useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import type { FloralProduct } from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface ProductModalProps {
  product: FloralProduct | null;
  onClose: () => void;
  onAddToBag: (payload: {
    product: FloralProduct;
    variantId: string;
    quantity: number;
    giftNote: string;
  }) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [giftNote, setGiftNote] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setGiftNote('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = product.basePrice + activeVariant.priceDelta;
  const lineTotal = unitPrice * quantity;

  const handleSubmit = () => {
    onAddToBag({
      product,
      variantId: activeVariant.id,
      quantity,
      giftNote: giftNote.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-canvas border border-hairline grid grid-cols-1 lg:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close arrangement details"
          className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 bg-canvas/90 border border-hairline text-ink hover:bg-surface transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Media column */}
        <div className="bg-surface flex flex-col">
          <BotanicalImage
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={product.name}
            className="w-full aspect-[4/3] lg:aspect-auto lg:h-full"
          />
        </div>

        {/* Contiguous purchase module */}
        <div className="p-6 sm:p-10 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </div>
            <h2
              id="product-modal-title"
              className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-ink leading-tight"
            >
              {product.name}
            </h2>
            <p className="text-lg font-medium text-ink tabular-nums">${unitPrice}</p>
          </div>

          <p className="text-[15px] leading-relaxed text-ink-muted">{product.longDescription}</p>

          {/* Variant selection */}
          <div className="flex flex-col gap-2.5 pt-2 border-t border-hairline">
            <span className="text-xs font-medium text-ink">Select Format</span>
            <div className="grid grid-cols-1 gap-2">
              {product.variants.map((variant) => {
                const isSelected = variant.id === activeVariant.id;
                const price = product.basePrice + variant.priceDelta;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`flex items-center justify-between px-4 py-3 text-left border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-pine bg-surface text-ink'
                        : 'border-hairline bg-canvas text-ink hover:border-ink-muted'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{variant.label}</span>
                      <span className="text-xs text-ink-muted">{variant.stemNote}</span>
                    </div>
                    <span className="text-sm font-medium tabular-nums whitespace-nowrap shrink-0">
                      ${price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional gift note */}
          <div className="flex flex-col gap-2">
            <label htmlFor="gift-note-input" className="text-xs font-medium text-ink">
              Handwritten Card Message (optional)
            </label>
            <textarea
              id="gift-note-input"
              rows={2}
              maxLength={220}
              value={giftNote}
              onChange={(e) => setGiftNote(e.target.value)}
              placeholder="Write a brief note for the linen card..."
              className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-hairline text-ink placeholder:text-ink-muted/70 focus:border-pine resize-none"
            />
          </div>

          {/* Quantity + Add CTA */}
          <div className="flex items-center gap-3 pt-1">
            <div className="flex items-center border border-hairline bg-canvas shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-11 h-11 flex items-center justify-center text-ink hover:bg-surface transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-11 h-11 flex items-center justify-center text-ink hover:bg-surface transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 h-11 px-6 bg-pine hover:bg-pine-hover text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer tabular-nums"
            >
              Add to Bag — ${lineTotal}
            </button>
          </div>

          {/* Botanical specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-hairline text-xs leading-relaxed">
            <div className="flex flex-col gap-1.5">
              <span className="font-medium text-ink">Primary Stems</span>
              <ul className="text-ink-muted space-y-1">
                {product.stems.map((stem) => (
                  <li key={stem}>{stem}</li>
                ))}
              </ul>
              <span className="pt-2 text-ink-muted">{product.dimensions}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-medium text-ink">Care Notes</span>
              <ul className="text-ink-muted space-y-1">
                {product.care.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
