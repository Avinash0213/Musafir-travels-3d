import { useState } from 'react';
import {
  BookingDraft,
  EXPEDITION_CATEGORIES,
  ExpeditionCategory,
  HANDOFF_LOCATIONS,
  SavedPass,
} from '../data/musafirData';
import { AppIcon } from './AppIcon';

interface BookingDrawerProps {
  open: boolean;
  draft: BookingDraft;
  onUpdateDraft: (next: Partial<BookingDraft>) => void;
  onClose: () => void;
  onConfirmBooking: (pass: SavedPass) => void;
}

const CATEGORIES: ExpeditionCategory[] = ['bikes', 'rafting', 'bungee', 'bus', 'camping'];

export function BookingDrawer({
  open,
  draft,
  onUpdateDraft,
  onClose,
  onConfirmBooking,
}: BookingDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedPass, setConfirmedPass] = useState<SavedPass | null>(null);

  if (!open) return null;

  const activeConfig = EXPEDITION_CATEGORIES[draft.category];
  const selectedVariant =
    activeConfig.variants.find((v) => v.name === draft.variantName) || activeConfig.variants[0];
  const totalPrice = activeConfig.perTraveler
    ? selectedVariant.price * draft.travelers
    : selectedVariant.price;

  const promoApplied = draft.promoCode.trim().toUpperCase() === 'MUSAFIR2025';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name for the dispatch pass.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }
    setErrorMsg(null);
    const pass: SavedPass = {
      ...draft,
      variantName: selectedVariant.name,
      passId: `MSF-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: trimmedName,
      phone: cleanedPhone.slice(-10),
      totalPrice,
      createdAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Confirmed Slot',
    };
    onConfirmBooking(pass);
    setConfirmedPass(pass);
  };

  const whatsappText = encodeURIComponent(
    `Hi Musafir Travel! I locked slot ${confirmedPass?.passId || ''} for ${selectedVariant.name} on ${draft.date} (${draft.travelers} person/unit). Pickup: ${draft.handoffLocation}.${
      promoApplied ? ' Promo: MUSAFIR2025.' : ''
    }`,
  );

  const handleClose = () => {
    setConfirmedPass(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end"
      onClick={handleClose}
    >
      <aside
        className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        aria-label="Instant Slot & Enquiry Drawer"
      >
        {/* Drawer Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <span className="text-[11px] font-extrabold text-secondary uppercase tracking-widest">
              60-Second Dispatch Lock
            </span>
            <h2 className="font-display text-[22px] font-bold text-slate-900 leading-tight">
              {confirmedPass ? 'Slot Locked at Nepali Farm' : 'Reserve Your Musafir Slot'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close booking drawer"
            className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <AppIcon name="close" size={19} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          {confirmedPass ? (
            <div className="flex flex-col gap-5">
              <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-primary">
                    Instant Pass Issued
                  </span>
                  <span className="font-numeric text-xs font-bold px-2.5 py-0.5 rounded bg-white border border-sky-200 text-sky-800">
                    {confirmedPass.passId}
                  </span>
                </div>
                <h3 className="font-display text-[20px] font-bold text-slate-900">
                  {confirmedPass.variantName}
                </h3>
                <p className="text-sm text-slate-600">
                  {confirmedPass.date} · {confirmedPass.travelers}{' '}
                  {confirmedPass.travelers === 1 ? 'Adventurer' : 'Adventurers'} ·{' '}
                  {confirmedPass.handoffLocation}
                </p>
                <div className="pt-2 border-t border-sky-200/70 flex items-baseline justify-between">
                  <span className="text-xs font-bold text-slate-600 uppercase">
                    Pay at Basecamp (Zero Advance)
                  </span>
                  <span className="font-numeric text-[24px] font-black text-primary">
                    ₹{confirmedPass.totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {promoApplied && (
                <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 text-orange-900 text-sm flex items-start gap-2.5">
                  <AppIcon name="local_activity" size={19} className="text-secondary mt-0.5" />
                  <div>
                    <strong>MUSAFIR2025 Active:</strong> Free second ISI helmet upgrade + offline
                    Garhwal waterfall map unlocked at Nepali Farm check-in.
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 flex flex-col gap-1.5">
                <span className="font-bold text-slate-900">Next Step: 10-Min Handoff</span>
                <span>
                  Show pass <strong>{confirmedPass.passId}</strong> at Plot 14, Nepali Farm
                  Junction (or share on WhatsApp below) for instant vehicle &amp; gear readiness.
                </span>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={`https://wa.me/917895401724?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-xl bg-secondary hover:bg-orange-600 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-colors"
                >
                  <AppIcon name="chat" size={17} />
                  <span>Send Pass to WhatsApp Dispatch</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Category Pills */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Expedition Type
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((catKey) => {
                    const cat = EXPEDITION_CATEGORIES[catKey];
                    const active = draft.category === catKey;
                    return (
                      <button
                        key={catKey}
                        type="button"
                        onClick={() =>
                          onUpdateDraft({
                            category: catKey,
                            variantName: cat.variants[0].name,
                          })
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <AppIcon name={cat.icon} size={14} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Variant Selector */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="drawer-variant"
                  className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                >
                  Ride / Expedition Variant
                </label>
                <select
                  id="drawer-variant"
                  value={selectedVariant.name}
                  onChange={(e) => onUpdateDraft({ variantName: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 focus:outline-none focus:border-primary"
                >
                  {activeConfig.variants.map((v) => (
                    <option key={v.name} value={v.name}>
                      {v.name} — ₹{v.price.toLocaleString('en-IN')}
                    </option>
                  ))}
                </select>
                <span className="text-xs text-slate-500">{selectedVariant.detail}</span>
              </div>

              {/* Date + Count */}
              <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="drawer-date"
                    className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                  >
                    Travel Date
                  </label>
                  <input
                    id="drawer-date"
                    type="date"
                    value={draft.date}
                    onChange={(e) => onUpdateDraft({ date: e.target.value })}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Musafirs
                  </span>
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-slate-200 bg-slate-50">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateDraft({ travelers: Math.max(1, draft.travelers - 1) })
                      }
                      className="w-7 h-7 rounded-lg bg-slate-200 hover:bg-slate-300 font-black text-slate-900 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-numeric text-base font-bold text-primary">
                      {draft.travelers}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateDraft({ travelers: Math.min(15, draft.travelers + 1) })
                      }
                      className="w-7 h-7 rounded-lg bg-slate-200 hover:bg-slate-300 font-black text-slate-900 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Handoff Location */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="drawer-pickup"
                  className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                >
                  Handoff / Boarding Point
                </label>
                <select
                  id="drawer-pickup"
                  value={draft.handoffLocation}
                  onChange={(e) => onUpdateDraft({ handoffLocation: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 focus:outline-none focus:border-primary"
                >
                  {HANDOFF_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Traveler Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="drawer-name"
                    className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                  >
                    Your Full Name
                  </label>
                  <input
                    id="drawer-name"
                    type="text"
                    required
                    placeholder="e.g. Aarav Sharma"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="drawer-phone"
                    className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                  >
                    WhatsApp Mobile
                  </label>
                  <input
                    id="drawer-phone"
                    type="tel"
                    required
                    placeholder="+91 98XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Promo Code */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="drawer-promo"
                  className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                >
                  Promo Code (Optional)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    id="drawer-promo"
                    type="text"
                    placeholder="Enter MUSAFIR2025"
                    value={draft.promoCode}
                    onChange={(e) => onUpdateDraft({ promoCode: e.target.value })}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold uppercase text-slate-900 focus:outline-none focus:border-primary"
                  />
                  {!promoApplied && (
                    <button
                      type="button"
                      onClick={() => onUpdateDraft({ promoCode: 'MUSAFIR2025' })}
                      className="px-3 py-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-secondary text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      Apply MUSAFIR2025
                    </button>
                  )}
                </div>
                {promoApplied && (
                  <span className="text-xs font-semibold text-emerald-700">
                    Code applied: Free 2nd ISI Helmet + Offline Waterfall Route Map included.
                  </span>
                )}
              </div>

              {errorMsg && (
                <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              {/* Quote Summary & Submit */}
              <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-col items-stretch gap-3 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                    Total Basecamp Quote
                  </span>
                  <span className="font-numeric text-[26px] font-black text-sky-400 leading-none">
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-slate-300 block mt-1">
                    Free cancellation · Pay on pickup
                  </span>
                </div>
                <button
                  type="submit"
                  className="px-5 py-3.5 rounded-xl bg-secondary hover:bg-orange-600 text-white text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-orange-500/30 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <AppIcon name="bolt" size={17} />
                  <span>Lock Slot Now</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
