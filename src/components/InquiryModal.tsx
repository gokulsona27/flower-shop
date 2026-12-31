import { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';

interface InquiryModalProps {
  topic: string | null;
  onClose: () => void;
}

export function InquiryModal({ topic, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (topic) {
      setName('');
      setEmail('');
      setDate('');
      setMessage('');
      setError('');
      setSubmitted(false);
    }
  }, [topic]);

  useEffect(() => {
    if (!topic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [topic, onClose]);

  if (!topic) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-canvas border border-hairline p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry dialog"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-ink hover:bg-surface transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5 pr-8">
              <span className="text-xs text-ink-muted">Studio Inquiry</span>
              <h2
                id="inquiry-modal-title"
                className="font-display text-3xl font-normal text-ink"
              >
                {topic}
              </h2>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="inq-name" className="text-xs font-medium text-ink">
                Your Name
              </label>
              <input
                id="inq-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Claire Bennett"
                className="w-full h-10 px-3 text-sm bg-canvas border border-hairline text-ink focus:border-pine"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-email" className="text-xs font-medium text-ink">
                  Email Address
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire@example.com"
                  className="w-full h-10 px-3 text-sm bg-canvas border border-hairline text-ink focus:border-pine"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="inq-date" className="text-xs font-medium text-ink">
                  Target Date (optional)
                </label>
                <input
                  id="inq-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-canvas border border-hairline text-ink focus:border-pine"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="inq-message" className="text-xs font-medium text-ink">
                Details or Palette Notes
              </label>
              <textarea
                id="inq-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your space, guest count, or preferred flowers..."
                className="w-full px-3 py-2.5 text-sm bg-canvas border border-hairline text-ink focus:border-pine resize-none"
              />
            </div>

            {error && (
              <p className="text-xs text-[#7F2F28] bg-[#F8EEEC] border border-[#E5C9C5] px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 h-10 text-sm text-ink-muted hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 h-10 bg-pine hover:bg-pine-hover text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-5 py-4">
            <div className="w-10 h-10 bg-surface border border-hairline flex items-center justify-center text-pine">
              <Check className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-3xl text-ink">Inquiry Received</h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Thank you, {name}. Our studio will follow up regarding {topic.toLowerCase()} at{' '}
                {email} within one business day.
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 h-10 bg-pine hover:bg-pine-hover text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
