import { ExpeditionCategory, POPULAR_EXPEDITIONS, PopularExpedition } from '../data/musafirData';
import { AppIcon } from './AppIcon';
import { ResilientImage } from './ResilientImage';

interface PopularExpeditionsProps {
  onSelectExpedition: (category: ExpeditionCategory, variantName: string) => void;
}

export function PopularExpeditions({ onSelectExpedition }: PopularExpeditionsProps) {
  return (
    <section className="w-full py-16 px-5 md:px-8 bg-surface-container-low">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <AppIcon name="schedule" size={16} className="text-secondary" />
              <span className="text-[11px] text-secondary tracking-widest uppercase font-extrabold">
                Limited Capacity Expeditions
              </span>
            </div>
            <h2 className="font-display text-[28px] md:text-[42px] leading-[1.1] text-slate-900 font-extrabold tracking-tight text-balance">
              Grab Yours Before Slots Fill Today
            </h2>
            <p className="text-[15px] text-slate-600 max-w-xl leading-relaxed">
              Strict Uttarakhand river permit quotas and peak Himalayan riding weekends mean limited
              capacity. Real-time fleet status updated continuously.
            </p>
          </div>

          <a
            className="inline-flex items-center gap-2 text-[14px] text-primary hover:text-sky-700 font-bold transition-colors whitespace-nowrap shrink-0"
            href="tel:+917895401724"
          >
            <span>Need custom group dispatch? Call +91 78954 01724</span>
            <AppIcon name="arrow_forward" size={16} />
          </a>
        </div>

        {/* 4 High-Converting Expedition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {POPULAR_EXPEDITIONS.map((item: PopularExpedition) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  fallbackIcon="terrain"
                  fallbackLabel={item.title}
                />
                <div
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg font-extrabold text-[11px] tracking-wider uppercase flex items-center gap-1 shadow-md ${item.topBadgeClass}`}
                >
                  <AppIcon name={item.topBadgeIcon} size={13} />
                  <span>{item.topBadge}</span>
                </div>
                <div
                  className={`absolute bottom-3 left-3 px-2.5 py-1 rounded bg-white/95 text-[11px] font-bold border border-slate-200 shadow-sm ${item.bottomBadgeClass}`}
                >
                  {item.bottomBadge}
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="text-sky-700 tracking-wider uppercase">{item.kicker}</span>
                    <span className="text-orange-600 font-numeric">{item.rating}</span>
                  </div>
                  <h3 className="font-display text-[19px] text-slate-900 font-bold leading-snug group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-slate-600 leading-relaxed">{item.description}</p>
                </div>

                <div className="flex flex-col gap-3 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {item.rateLabel}
                      </span>
                      <span className="font-numeric text-[22px] font-black text-slate-900 leading-tight">
                        ₹{item.price.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-slate-500"> {item.unit}</span>
                      </span>
                    </div>
                    <span
                      className={`text-[11px] border px-2 py-1 rounded font-bold whitespace-nowrap ${item.highlightTagClass}`}
                    >
                      {item.highlightTag}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectExpedition(item.category, item.variantName)}
                    className="w-full py-2.5 px-4 rounded-lg bg-sky-50 hover:bg-primary text-sky-700 hover:text-white text-[13px] font-bold text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <AppIcon name="bolt" size={16} />
                    <span>{item.ctaLabel}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
