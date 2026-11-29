import { IMAGES } from '../data/musafirData';
import { AppIcon } from './AppIcon';
import { HimalayanScene } from './HimalayanScene';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onJumpToSlots: () => void;
}

export function HeroSection({ onOpenBooking, onJumpToSlots }: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-sky-50 via-white to-surface-container-low pt-28 lg:pt-36 pb-16 border-b border-outline-variant/40">
      {/* Interactive 3D Himalayan Expedition Scene */}
      <HimalayanScene />

      {/* Atmospheric Ambient Backdrops */}
      <div className="absolute inset-0 pointer-events-none opacity-60 z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute top-1/2 -right-20 w-[500px] h-[500px] rounded-full bg-orange-100/50 blur-[120px]" />
      </div>

      {/* Editorial Scrimmed Hero Image Backdrop */}
      <div className="absolute inset-0 opacity-15 overflow-hidden z-0 pointer-events-none">
        <img
          src={IMAGES.heroBg}
          alt="Garhwal Himalayan pine-covered ridges and emerald Ganga river at dawn"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/80 to-surface-container-low" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
        {/* Live Scarcity & Basecamp Strip */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white/95 shadow-sm border border-slate-200">
            <AppIcon name="local_fire_department" size={15} className="text-secondary" />
            <span className="text-[11px] text-secondary font-bold tracking-wider uppercase">
              84 Travelers Booked Today
            </span>
            <span className="text-slate-300 text-xs" aria-hidden="true">·</span>
            <span className="text-[11px] text-red-600 tracking-wider uppercase font-extrabold">
              Only 6 Bikes Left for Weekend
            </span>
          </div>

          <button
            type="button"
            onClick={onJumpToSlots}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-100/80 hover:bg-sky-200/70 border border-sky-200 text-[11px] text-sky-900 font-semibold transition-colors cursor-pointer"
          >
            <AppIcon name="pin_drop" size={15} className="text-primary" />
            <span>Nepali Farm Basecamp Hub, Rishikesh</span>
          </button>
        </div>

        {/* Main Persuasion Typography Block + Live Basecamp Metric Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <h1 className="font-display text-[40px] leading-[1.05] md:text-[68px] md:leading-[1.03] text-slate-900 font-extrabold tracking-tight uppercase text-balance">
              Musafir bano. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-orange-500">
                Kahaniyan le jao.
              </span>
            </h1>

            <p className="text-[17px] md:text-[18px] text-slate-600 max-w-2xl font-normal leading-relaxed">
              <span className="text-slate-900 font-semibold">
                Ganga ke kinaare, apni raftaar mein.
              </span>{' '}
              Handcrafted Himalayan rides, untamed whitewater rapids, and stories you carry forever.
              100% verified adventure fleets ready in 15 minutes.
            </p>

            {/* Dual High-Urgency Action Triggers */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-8 py-4 rounded-xl bg-secondary hover:bg-orange-600 text-white text-[14px] font-bold flex items-center gap-2 shadow-[0_10px_25px_rgba(249,115,22,0.35)] transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <AppIcon name="bolt" size={19} />
                <span>Lock Your Adventure (Free Cancellation)</span>
              </button>

              <a
                className="px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-[14px] font-bold flex items-center gap-2 shadow-sm transition-all whitespace-nowrap"
                href="tel:+917895401724"
              >
                <AppIcon name="support_agent" size={19} className="text-primary" />
                <span>Instant Local Expert Call</span>
              </a>
            </div>
          </div>

          {/* Live Basecamp Metric Card */}
          <div className="lg:col-span-4 flex flex-col gap-1.5 bg-white/95 p-6 rounded-2xl shadow-xl border border-slate-200/90">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-sky-700 font-bold">
                Real-Time Dispatch
              </span>
              <span className="text-[11px] text-primary bg-sky-50 border border-sky-200 px-2 py-0.5 rounded font-bold uppercase">
                Live Status
              </span>
            </div>
            <div className="flex items-baseline gap-2 pt-1">
              <span className="font-numeric text-[28px] leading-none text-slate-900 font-black">
                10 Min
              </span>
              <span className="text-[13px] text-slate-500">avg pickup from Nepali Farm</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 mt-2 overflow-hidden border border-slate-200">
              <div
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: '82%' }}
              />
            </div>
            <span className="text-[13px] text-slate-600 mt-1.5 flex items-center gap-1.5 font-medium">
              <AppIcon name="flash_on" size={15} className="text-secondary" />
              Fleet sanitized &amp; fuel-prepped 6 mins ago
            </span>
          </div>
        </div>

        {/* Trust Marquee Metric Bar */}
        <div className="w-full bg-white/95 rounded-2xl p-4 shadow-md border border-slate-200/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="flex flex-col gap-0.5 md:px-4 py-1">
              <div className="flex items-center justify-center md:justify-start gap-1.5 text-secondary font-numeric text-[20px] font-black">
                <AppIcon name="star" size={19} filled className="text-secondary" />
                <span>4.9/5</span>
              </div>
              <span className="text-[11px] text-slate-500 uppercase font-semibold tracking-wider">
                1,840+ Musafirs Served
              </span>
            </div>

            <div className="flex flex-col gap-0.5 md:px-4 py-1">
              <div className="flex items-center justify-center md:justify-start gap-1.5 text-primary font-display text-[19px] font-bold">
                <AppIcon name="verified_user" size={21} />
                <span>Govt Approved</span>
              </div>
              <span className="text-[11px] text-slate-500 uppercase font-semibold tracking-wider">
                Certified River &amp; Jump Guides
              </span>
            </div>

            <div className="flex flex-col gap-0.5 md:px-4 py-1">
              <div className="flex items-center justify-center md:justify-start gap-1.5 text-slate-800 font-display text-[19px] font-bold">
                <AppIcon name="currency_rupee" size={20} className="text-secondary" />
                <span>Zero Hidden Cost</span>
              </div>
              <span className="text-[11px] text-slate-500 uppercase font-semibold tracking-wider">
                Transparent Invoicing
              </span>
            </div>

            <div className="flex flex-col gap-0.5 md:px-4 py-1">
              <div className="flex items-center justify-center md:justify-start gap-1.5 text-sky-600 font-display text-[19px] font-bold">
                <AppIcon name="electric_bolt" size={20} />
                <span>Nepali Farm Express</span>
              </div>
              <span className="text-[11px] text-slate-500 uppercase font-semibold tracking-wider">
                10-Min Highway Handoff
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
