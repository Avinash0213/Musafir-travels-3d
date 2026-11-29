import { useState } from 'react';
import { AppPage, IMAGES } from '../data/musafirData';
import { AppIcon } from './AppIcon';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activeNav: string;
  onNavigate: (target: AppPage | 'why-musafir' | 'reviews') => void;
  onOpenBooking: () => void;
  onOpenPasses: () => void;
  savedPassCount: number;
}

const NAV_ITEMS: Array<{
  id: AppPage | 'why-musafir' | 'reviews';
  label: string;
}> = [
  { id: 'adventures-and-rentals', label: 'Adventures & Rentals' },
  { id: 'river-expeditions', label: 'River Expeditions' },
  { id: 'packages', label: 'Packages' },
  { id: 'live-availability', label: 'Live Availability' },
  { id: 'why-musafir', label: 'Why Musafir' },
  { id: 'reviews', label: 'Reviews' },
];

export function Header({
  activeNav,
  onNavigate,
  onOpenBooking,
  onOpenPasses,
  savedPassCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: AppPage | 'why-musafir' | 'reviews') => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-outline-variant/60 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
      {/* Announcement Strip */}
      <div className="hidden xl:flex w-full bg-slate-900 text-slate-100 px-8 py-1.5 items-center justify-between text-[11px] leading-none tracking-[0.08em] font-extrabold">
        <div className="flex items-center gap-2.5">
          <AppIcon name="bolt" size={14} className="text-secondary" />
          <span className="text-orange-400 uppercase tracking-widest font-bold whitespace-nowrap">
            FAST 15-MIN BIKE DISPATCH AT NEPALI FARM BASE CAMP
          </span>
          <span className="text-slate-600" aria-hidden="true">|</span>
          <span className="text-sky-300 uppercase whitespace-nowrap">
            UTDB GOVT APPROVED CLASS-IV WATER RUNS
          </span>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <span className="flex items-center gap-1 whitespace-nowrap font-bold">
            <AppIcon name="verified" size={14} className="text-sky-400" />
            100% Safety Gear Verified
          </span>
          <span className="text-slate-600" aria-hidden="true">|</span>
          <a
            className="text-sky-300 hover:text-white transition-colors font-bold tracking-normal flex items-center gap-1 whitespace-nowrap"
            href="tel:+917895401724"
          >
            <AppIcon name="call" size={14} />
            24/7 Hotline: +91 78954 01724
          </a>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="h-16 sm:h-20 w-full px-3 sm:px-5 md:px-8 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-6 min-w-0">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 group shrink-0 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
          >
            <ResilientImage
              src={IMAGES.logo}
              alt="Musafir Adventure Logo"
              className="h-8 w-8 object-contain rounded"
              fallbackIcon="terrain"
              fallbackLabel="M"
            />
            <div className="flex flex-col">
              <span className="font-display text-[20px] leading-none font-bold text-on-surface group-hover:text-primary transition-colors tracking-tight whitespace-nowrap">
                MUSAFIR
              </span>
              <span className="text-[10px] font-extrabold text-primary tracking-[0.14em] leading-none mt-1 uppercase whitespace-nowrap">
                RISHIKESH
              </span>
            </div>
          </button>

          <nav className="hidden 2xl:flex items-center gap-5 text-[14px] font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                    isActive
                      ? 'text-primary font-bold border-primary'
                      : 'text-on-surface-variant hover:text-primary border-transparent font-semibold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3 shrink-0">
          <a
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors text-[14px] font-bold whitespace-nowrap shrink-0"
            href="tel:+917895401724"
          >
            <AppIcon name="call" size={17} className="text-primary" />
            <span className="font-numeric text-[14px] font-bold leading-none">+91 78954 01724</span>
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            aria-label="Book in 60 seconds"
            className="flex h-10 items-center justify-center gap-1.5 px-3 sm:px-4 rounded-lg bg-secondary text-white hover:bg-orange-600 transition-colors text-[14px] font-bold shadow-[0_4px_14px_0_rgba(249,115,22,0.35)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <AppIcon name="bolt" size={17} />
            <span className="hidden sm:inline">Book in 60s</span>
          </button>

          <button
            type="button"
            onClick={onOpenPasses}
            title="My Trip Passes & Saved Quotes"
            aria-label="Open My Trip Passes"
            className="relative w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center shrink-0 border border-primary/20 transition-colors cursor-pointer"
          >
            <AppIcon name="person" size={19} />
            {savedPassCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary text-white text-[10px] font-extrabold flex items-center justify-center font-numeric">
                {savedPassCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="2xl:hidden w-10 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center shrink-0 transition-colors"
          >
            <AppIcon name={mobileMenuOpen ? 'close' : 'menu'} size={21} />
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="2xl:hidden bg-white border-t border-slate-200 px-5 py-4 shadow-lg">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`px-3 py-2.5 rounded-lg text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-sky-50 text-primary border border-sky-200'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
