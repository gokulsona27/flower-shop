import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, Check, ArrowLeft } from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD,
  LOCAL_DELIVERY_FEE,
  type CartItem,
} from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  deliveryDate: string;
  address: string;
  total: number;
  itemCount: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('bag');
    }
  }, [open, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee = items.length === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : LOCAL_DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setFormError('Please fill in your name, phone number, street address, and postal code.');
      return;
    }
    setFormError('');
    const orderNum = `VR-${Math.floor(2100 + Math.random() * 7800)}`;
    const summary: ConfirmedOrder = {
      orderNumber: orderNum,
      customerName: customerName.trim(),
      deliveryDate,
      address: `${address.trim()}, ${postalCode.trim()}`,
      total: grandTotal,
      itemCount,
    };
    setConfirmedOrder(summary);
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="w-full max-w-md h-full bg-canvas border-l border-hairline flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-hairline">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1.5 -ml-1.5 text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-normal text-ink">
              {step === 'bag' && `Your Bag (${itemCount})`}
              {step === 'checkout' && 'Delivery Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center text-ink hover:bg-surface transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-surface border-b border-hairline text-xs text-ink-muted">
                {remainingForFreeDelivery > 0 ? (
                  <p>
                    Add <span className="font-medium text-ink tabular-nums">${remainingForFreeDelivery}</span> more for complimentary local delivery.
                  </p>
                ) : (
                  <p className="text-pine font-medium">
                    Your order qualifies for complimentary local delivery.
                  </p>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-16">
                  <p className="font-display text-2xl text-ink">Your bag is currently empty</p>
                  <p className="text-sm text-ink-muted max-w-xs">
                    Browse today&apos;s fresh bouquets, table centerpieces, and dried arrangements.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 bg-pine hover:bg-pine-hover text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Browse Arrangements
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-hairline">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                      <BotanicalImage
                        src={item.image}
                        alt={item.name}
                        fallbackLabel={item.name}
                        className="w-20 h-20 shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-ink truncate font-sans">
                            {item.name}
                          </h3>
                          <span className="text-sm font-medium text-ink tabular-nums shrink-0">
                            ${item.unitPrice * item.quantity}
                          </span>
                        </div>
                        <span className="text-xs text-ink-muted">{item.variantLabel}</span>
                        {item.giftNote && (
                          <p className="text-xs text-ink-muted italic mt-1 line-clamp-2">
                            Note: &ldquo;{item.giftNote}&rdquo;
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-hairline">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center text-ink hover:bg-surface transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center text-ink hover:bg-surface transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-2 text-ink-muted hover:text-ink transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-hairline bg-canvas flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm text-ink-muted">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-ink">${subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-ink-muted">
                  <span>Local Courier Delivery</span>
                  <span className="tabular-nums text-ink">
                    {deliveryFee === 0 ? 'Complimentary' : `$${deliveryFee}`}
                  </span>
                </div>
                <div className="flex items-center justify-between text-base font-medium text-ink pt-3 border-t border-hairline">
                  <span>Total</span>
                  <span className="tabular-nums">${grandTotal}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-2 w-full h-11 bg-pine hover:bg-pine-hover text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  Continue to Delivery
                </button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
              <p className="text-xs text-ink-muted leading-relaxed">
                This static storefront records a sample order receipt in your browser. No payment is charged.
              </p>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-name" className="text-xs font-medium text-ink">
                  Recipient Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Hannah Morales"
                  className="w-full h-10 px-3 text-sm bg-canvas border border-hairline text-ink focus:border-pine"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-phone" className="text-xs font-medium text-ink">
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(503) 555-0192"
                  className="w-full h-10 px-3 text-sm bg-canvas border border-hairline text-ink focus:border-pine"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-address" className="text-xs font-medium text-ink">
                  Street Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="1420 NW Flanders St, Apt 4B"
                  className="w-full h-10 px-3 text-sm bg-canvas border border-hairline text-ink focus:border-pine"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-postal" className="text-xs font-medium text-ink">
                    Postal Code
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="97209"
                    className="w-full h-10 px-3 text-sm bg-canvas border border-hairline text-ink focus:border-pine"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-date" className="text-xs font-medium text-ink">
                    Preferred Date
                  </label>
                  <input
                    id="checkout-date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-canvas border border-hairline text-ink focus:border-pine"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-xs text-[#7F2F28] bg-[#F8EEEC] border border-[#E5C9C5] px-3 py-2">
                  {formError}
                </p>
              )}
            </div>

            <div className="px-6 py-5 border-t border-hairline bg-canvas flex flex-col gap-3">
              <div className="flex items-center justify-between text-base font-medium text-ink">
                <span>Total (Pay on Delivery)</span>
                <span className="tabular-nums">${grandTotal}</span>
              </div>
              <button
                type="submit"
                className="w-full h-11 bg-pine hover:bg-pine-hover text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                Place Order
              </button>
            </div>
          </form>
        )}

        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 flex flex-col justify-between px-6 py-8">
            <div className="flex flex-col gap-6">
              <div className="w-11 h-11 bg-surface border border-hairline flex items-center justify-center text-pine">
                <Check className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs text-ink-muted">Order {confirmedOrder.orderNumber}</span>
                <h3 className="font-display text-3xl text-ink leading-tight">
                  Thank you, {confirmedOrder.customerName}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  We have reserved your {confirmedOrder.itemCount}{' '}
                  {confirmedOrder.itemCount === 1 ? 'arrangement' : 'arrangements'} for preparation on{' '}
                  {confirmedOrder.deliveryDate}.
                </p>
              </div>
              <div className="border-t border-b border-hairline py-4 flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-ink-muted">Delivery Address</span>
                  <span className="text-ink text-right max-w-[60%]">{confirmedOrder.address}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-muted">Payment Method</span>
                  <span className="text-ink">Pay on delivery</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-hairline font-medium">
                  <span className="text-ink">Total</span>
                  <span className="text-ink tabular-nums">${confirmedOrder.total}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full h-11 bg-pine hover:bg-pine-hover text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              Return to Shop
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
