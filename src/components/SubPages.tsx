import { useState } from 'react';
import {
  AppPage,
  EXPEDITION_CATEGORIES,
  ExpeditionCategory,
  LiveSlotItem,
  PACKAGES_DATA,
  RIVER_RUNS,
} from '../data/musafirData';
import { AppIcon } from './AppIcon';

interface SubPagesProps {
  page: Exclude<AppPage, 'home'>;
  liveSlots: LiveSlotItem[];
  onBackHome: () => void;
  onSelectForBooking: (category: ExpeditionCategory, variantName: string, priceOverride?: number) => void;
}

export function SubPages({
  page,
  liveSlots,
  onBackHome,
  onSelectForBooking,
}: SubPagesProps) {
  const [fleetFilter, setFleetFilter] = useState<'all' | ExpeditionCategory>('all');
  const [slotFilter, setSlotFilter] = useState<'all' | ExpeditionCategory>('all');

  return (
    <div className="pt-24 sm:pt-28 lg:pt-36 pb-16 min-h-[75vh] bg-surface-container-low px-5 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-sky-700 transition-colors cursor-pointer"
          >
            <AppIcon name="arrow_back" size={18} />
            <span>Back to Musafir Home</span>
          </button>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Nepali Farm Junction Hub · Instant Dispatch
          </span>
        </div>

        {/* 1. ADVENTURES & RENTALS */}
        {page === 'adventures-and-rentals' && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-secondary">
                  Complete Verified Inventory
                </span>
                <h1 className="font-display text-[32px] md:text-[44px] font-extrabold text-slate-900 leading-tight">
                  Adventures &amp; Himalayan Fleet
                </h1>
                <p className="text-[15px] text-slate-600 max-w-2xl mt-1">
                  Every bike, raft, bungee pass, and intercity coach operated directly from our
                  Nepali Farm bypass hub with transparent base rates.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200">
                {(['all', 'bikes', 'rafting', 'bungee', 'bus', 'camping'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFleetFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors cursor-pointer ${
                      fleetFilter === cat
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cat === 'all' ? 'All Categories' : EXPEDITION_CATEGORIES[cat].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(Object.keys(EXPEDITION_CATEGORIES) as ExpeditionCategory[])
                .filter((k) => fleetFilter === 'all' || fleetFilter === k)
                .flatMap((catKey) =>
                  EXPEDITION_CATEGORIES[catKey].variants.map((variant) => ({
                    cat: EXPEDITION_CATEGORIES[catKey],
                    variant,
                  })),
                )
                .map(({ cat, variant }) => (
                  <div
                    key={`${cat.id}-${variant.name}`}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                        <span className="text-primary uppercase tracking-wider flex items-center gap-1">
                          <AppIcon name={cat.icon} size={15} />
                          {cat.label}
                        </span>
                        <span className="text-secondary">{variant.badge}</span>
                      </div>
                      <h3 className="font-display text-[19px] font-bold text-slate-900">
                        {variant.name}
                      </h3>
                      <p className="text-[13px] text-slate-600">{variant.detail}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <div>
                        <span className="font-numeric text-[22px] font-black text-slate-900">
                          ₹{variant.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-500"> {cat.suffix}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectForBooking(cat.id, variant.name)}
                        className="px-4 py-2 rounded-lg bg-sky-50 hover:bg-primary text-primary hover:text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        Lock Slot
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* 2. RIVER EXPEDITIONS */}
        {page === 'river-expeditions' && (
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-primary">
                UTDB &amp; IRF Accredited Whitewater
              </span>
              <h1 className="font-display text-[32px] md:text-[44px] font-extrabold text-slate-900 leading-tight">
                Ganga River Expeditions (12KM – 36KM)
              </h1>
              <p className="text-[15px] text-slate-600 max-w-2xl mt-1">
                Choose your rapid intensity. Every raft includes a dedicated rescue kayaker,
                US-Coast-Guard-grade life jacket, helmet, and dry bag.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {RIVER_RUNS.map((run) => (
                <div
                  key={run.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                        {run.distance} · {run.grade}
                      </span>
                      <span className="text-xs font-bold text-secondary font-numeric">
                        {run.slotsLeft} permits left today
                      </span>
                    </div>
                    <h2 className="font-display text-[24px] font-bold text-slate-900">
                      {run.stretch}
                    </h2>
                    <p className="text-sm text-slate-600">
                      <strong>Duration:</strong> {run.duration} · <strong>Total Rapids:</strong>{' '}
                      {run.rapidsCount} · <strong>Best for:</strong> {run.idealFor}
                    </p>
                    <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3">
                      <strong className="text-slate-900">Signature Rapids:</strong>{' '}
                      {run.highlightRapids.join(' · ')}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div>
                      <span className="font-numeric text-[26px] font-black text-slate-900">
                        ₹{run.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-500"> /person all-inclusive</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectForBooking(
                          'rafting',
                          EXPEDITION_CATEGORIES.rafting.variants.find((v) =>
                            v.name.includes(run.distance.replace(' ', '')),
                          )?.name || EXPEDITION_CATEGORIES.rafting.variants[0].name,
                        )
                      }
                      className="px-5 py-2.5 rounded-xl bg-primary hover:bg-sky-700 text-white text-sm font-bold transition-colors cursor-pointer"
                    >
                      Book {run.distance} Run
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. PACKAGES */}
        {page === 'packages' && (
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-secondary">
                Curated Multi-Activity Combos
              </span>
              <h1 className="font-display text-[32px] md:text-[44px] font-extrabold text-slate-900 leading-tight">
                Rishikesh &amp; Garhwal Adventure Packages
              </h1>
              <p className="text-[15px] text-slate-600 max-w-2xl mt-1">
                Bundle bikes, Class-IV rafting, riverside stays, and 83m bungee slots with
                instant savings and single-point Nepali Farm dispatch.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PACKAGES_DATA.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-primary uppercase tracking-wider">{pkg.duration}</span>
                      <span className="text-secondary">{pkg.badge}</span>
                    </div>
                    <h2 className="font-display text-[22px] font-bold text-slate-900 leading-snug">
                      {pkg.name}
                    </h2>
                    <p className="text-sm text-slate-600">{pkg.tagline}</p>

                    <ul className="flex flex-col gap-2 pt-2 text-sm text-slate-700">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <AppIcon name="check_circle" size={17} className="text-primary mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-xs text-slate-400 line-through font-numeric block">
                        ₹{pkg.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="font-numeric text-[26px] font-black text-slate-900">
                        ₹{pkg.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectForBooking(pkg.category, pkg.variantName)}
                      className="px-5 py-3 rounded-xl bg-secondary hover:bg-orange-600 text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-colors cursor-pointer"
                    >
                      Lock Package
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. LIVE AVAILABILITY MATRIX */}
        {page === 'live-availability' && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-primary">
                  Real-Time Dispatch Board
                </span>
                <h1 className="font-display text-[32px] md:text-[44px] font-extrabold text-slate-900 leading-tight">
                  Live Slot &amp; Fleet Availability Matrix
                </h1>
                <p className="text-[15px] text-slate-600 max-w-2xl mt-1">
                  Updated continuously at Nepali Farm Junction. Locking a slot reserves your bike,
                  raft permit, or bungee window immediately with zero advance fee.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200">
                {(['all', 'bikes', 'rafting', 'bungee', 'bus'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSlotFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors cursor-pointer ${
                      slotFilter === cat
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cat === 'all' ? 'All Slots' : EXPEDITION_CATEGORIES[cat].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-5">Machine / Batch</th>
                      <th className="py-3.5 px-4">Dispatch Hub</th>
                      <th className="py-3.5 px-4">Time Window</th>
                      <th className="py-3.5 px-4">Remaining</th>
                      <th className="py-3.5 px-4">Rate</th>
                      <th className="py-3.5 px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {liveSlots
                      .filter((s) => slotFilter === 'all' || s.category === slotFilter)
                      .map((slot) => (
                        <tr key={slot.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-4 px-5">
                            <div className="font-bold text-slate-900">{slot.title}</div>
                            <div className="text-xs text-slate-500">{slot.status}</div>
                          </td>
                          <td className="py-4 px-4 text-slate-700">{slot.hub}</td>
                          <td className="py-4 px-4 text-slate-700 font-medium">{slot.window}</td>
                          <td className="py-4 px-4">
                            <span
                              className={`font-numeric font-bold ${
                                slot.remaining <= 3 ? 'text-red-600' : 'text-sky-700'
                              }`}
                            >
                              {slot.remaining} / {slot.capacity} left
                            </span>
                          </td>
                          <td className="py-4 px-4 font-numeric font-black text-slate-900">
                            ₹{slot.price.toLocaleString('en-IN')}
                            <span className="text-xs font-normal text-slate-500">
                              {' '}
                              {slot.unit}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-right">
                            <button
                              type="button"
                              disabled={slot.remaining <= 0}
                              onClick={() => onSelectForBooking(slot.category, slot.variantName)}
                              className="px-4 py-2 rounded-lg bg-secondary hover:bg-orange-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                            >
                              {slot.remaining > 0 ? 'Reserve Now' : 'Full'}
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
