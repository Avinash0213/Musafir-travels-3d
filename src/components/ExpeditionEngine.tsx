import {
  BookingDraft,
  EXPEDITION_CATEGORIES,
  ExpeditionCategory,
  HANDOFF_LOCATIONS,
} from '../data/musafirData';
import { AppIcon } from './AppIcon';

interface ExpeditionEngineProps {
  draft: BookingDraft;
  onUpdateDraft: (next: Partial<BookingDraft>) => void;
  onOpenBookingWithDraft: () => void;
}

const CATEGORY_ORDER: ExpeditionCategory[] = ['bikes', 'rafting', 'bungee', 'bus', 'camping'];

export function ExpeditionEngine({
  draft,
  onUpdateDraft,
  onOpenBookingWithDraft,
}: ExpeditionEngineProps) {
  const activeConfig = EXPEDITION_CATEGORIES[draft.category];
  const selectedVariant =
    activeConfig.variants.find((v) => v.name === draft.variantName) || activeConfig.variants[0];

  const calculatedPrice = activeConfig.perTraveler
    ? selectedVariant.price * draft.travelers
    : selectedVariant.price;

  const handleCategoryChange = (cat: ExpeditionCategory) => {
    const firstVariant = EXPEDITION_CATEGORIES[cat].variants[0].name;
    onUpdateDraft({ category: cat, variantName: firstVariant });
  };

  return (
    <section className="relative w-full -mt-6 z-20 px-5 md:px-8">
      <div className="max-w-6xl mx-auto bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200 p-4 md:p-6">
        {/* Selector Tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-3 scrollbar-none"
          role="tablist"
          aria-label="Expedition Categories"
        >
          {CATEGORY_ORDER.map((catKey) => {
            const cat = EXPEDITION_CATEGORIES[catKey];
            const isActive = draft.category === catKey;
            return (
              <button
                key={catKey}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(catKey)}
                className={`px-4 py-2.5 rounded-xl text-[14px] font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <AppIcon name={cat.icon} size={17} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Configurator Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="flex min-w-0 flex-col gap-1 bg-slate-50 border border-slate-200 p-3 rounded-xl">
            <label
              htmlFor="variant-select"
              className="text-[11px] text-slate-500 uppercase font-bold tracking-wider"
            >
              Select Ride / Variant
            </label>
            <select
              id="variant-select"
              value={selectedVariant.name}
              onChange={(e) => onUpdateDraft({ variantName: e.target.value })}
              className="w-full min-w-0 bg-transparent text-base sm:text-[14px] text-slate-900 font-semibold focus:outline-none cursor-pointer"
            >
              {activeConfig.variants.map((v) => (
                <option key={v.name} value={v.name} className="bg-white text-slate-900">
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex min-w-0 flex-col gap-1 bg-slate-50 border border-slate-200 p-3 rounded-xl">
            <label
              htmlFor="expedition-date"
              className="text-[11px] text-slate-500 uppercase font-bold tracking-wider"
            >
              Travel Date
            </label>
            <input
              id="expedition-date"
              type="date"
              value={draft.date}
              onChange={(e) => onUpdateDraft({ date: e.target.value })}
              className="w-full min-w-0 bg-transparent text-base sm:text-[14px] text-slate-900 font-semibold focus:outline-none cursor-pointer"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1 bg-slate-50 border border-slate-200 p-3 rounded-xl">
            <span className="text-[11px] text-slate-500 uppercase font-bold tracking-wider">
              Musafirs (Adventurers)
            </span>
            <div className="flex items-center justify-between pt-0.5">
              <button
                type="button"
                aria-label="Decrease traveler count"
                onClick={() =>
                  onUpdateDraft({ travelers: Math.max(1, draft.travelers - 1) })
                }
                className="w-7 h-7 rounded-lg bg-slate-200 text-slate-900 font-black flex items-center justify-center hover:bg-slate-300 transition-colors cursor-pointer"
              >
                -
              </button>
              <span className="font-numeric text-[20px] leading-none font-bold text-primary">
                {draft.travelers}
              </span>
              <button
                type="button"
                aria-label="Increase traveler count"
                onClick={() =>
                  onUpdateDraft({ travelers: Math.min(15, draft.travelers + 1) })
                }
                className="w-7 h-7 rounded-lg bg-slate-200 text-slate-900 font-black flex items-center justify-center hover:bg-slate-300 transition-colors cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-1 bg-slate-50 border border-slate-200 p-3 rounded-xl">
            <label
              htmlFor="pickup-select"
              className="text-[11px] text-slate-500 uppercase font-bold tracking-wider"
            >
              Handoff Location
            </label>
            <select
              id="pickup-select"
              value={draft.handoffLocation}
              onChange={(e) => onUpdateDraft({ handoffLocation: e.target.value })}
              className="w-full min-w-0 bg-transparent text-base sm:text-[14px] text-slate-900 font-semibold focus:outline-none cursor-pointer"
            >
              {HANDOFF_LOCATIONS.map((loc) => (
                <option key={loc} value={loc} className="bg-white text-slate-900">
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Footer with Live Calculation */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 mt-3 border-t border-slate-100">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex flex-col">
              <span className="text-[11px] text-slate-500 uppercase font-bold tracking-wider">
                Instant Live Quote
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-numeric text-[28px] leading-none text-primary font-black">
                  ₹{calculatedPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-[13px] text-slate-500">
                  {activeConfig.perTraveler
                    ? `for ${draft.travelers} ${draft.travelers === 1 ? 'person' : 'people'}`
                    : activeConfig.suffix}
                </span>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-200 hidden sm:block" />

            <div className="hidden sm:flex flex-col">
              <span className="text-[11px] text-secondary font-bold uppercase tracking-wider">
                Free Inclusions
              </span>
              <span className="text-[13px] text-slate-600">{activeConfig.inclusions}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenBookingWithDraft}
            className="w-full md:w-auto px-4 sm:px-7 py-3.5 rounded-xl bg-primary hover:bg-sky-700 text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition-all cursor-pointer text-center"
          >
            <span>Check Live Availability &amp; Lock Quote</span>
            <AppIcon name="arrow_forward" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
