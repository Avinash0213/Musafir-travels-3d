import { useState } from 'react';
import { AppPage, IMAGES } from '../data/musafirData';
import { AppIcon } from './AppIcon';
import { ResilientImage } from './ResilientImage';

interface PromoAndFooterProps {
  onRedeemPromo: () => void;
  onNavigate: (target: AppPage | 'why-musafir' | 'reviews') => void;
  onOpenBooking: () => void;
}

const POLICY_COPY: Record<string, { title: string; body: string }> = {
  safety: {
    title: 'Safety Guidelines & Equipment Standard',
    body: 'All river expeditions operate exclusively under UTDB-licensed guides using high-buoyancy life jackets, helmets, and dedicated rescue kayakers. Two-wheeler rentals include pre-ride brake, tire tread, and clutch checks plus sanitized ISI helmets.',
  },
  weather: {
    title: 'Weather & Ganga Water Discharge Protocol',
    body: 'River levels are monitored every morning with local authorities. If high water discharge or heavy rain halts rafting or bungee operations, travelers receive an immediate 100% refund or free reschedule with zero deduction.',
  },
  cancellation: {
    title: 'Cancellation & Rescheduling Terms',
    body: 'Free date changes up to 24 hours prior to handoff. Weather or permit halts qualify for 100% instant refund. No hidden charges or surge penalties at Nepali Farm Basecamp.',
  },
  privacy: {
    title: 'Privacy & Digital ID Verification Policy',
    body: 'We never retain original passports or physical IDs indefinitely. Driving License and Aadhaar verification is handled digitally on-spot at Nepali Farm Junction solely for vehicle dispatch insurance compliance.',
  },
};

export function PromoAndFooter({
  onRedeemPromo,
  onNavigate,
  onOpenBooking,
}: PromoAndFooterProps) {
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  return (
    <>
      {/* Bottom High-Conversion Banner */}
      <section className="w-full py-16 px-5 md:px-8 bg-surface-container-low">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-5 sm:p-8 lg:p-14 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
          <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-sky-500/25 blur-3xl pointer-events-none" />

          <div className="flex flex-col gap-3 relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-orange-500/20 border border-orange-400/30 text-orange-300 text-[11px] font-bold uppercase tracking-wider w-fit">
              <AppIcon name="local_activity" size={14} />
              <span>Special Promo: Code &ldquo;MUSAFIR2025&rdquo;</span>
            </div>

            <h2 className="font-display text-[32px] md:text-[46px] text-white font-extrabold tracking-tight leading-tight">
              Safar tumhara. <br />
              <span className="text-sky-400">Saath Musafir ka.</span>
            </h2>

            <p className="text-[16px] md:text-[17px] text-slate-300 leading-relaxed">
              Planning your weekend in the holy valley? Quote code{' '}
              <span className="text-orange-400 font-bold">MUSAFIR2025</span> to claim a free second
              ISI helmet upgrade and an offline Garhwal Himalayan waterfall route map.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                className="flex items-center gap-1.5 text-sky-400 hover:underline font-bold font-numeric text-[20px]"
                href="tel:+917895401724"
              >
                <AppIcon name="call" size={20} />
                <span>+91 78954 01724</span>
              </a>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="text-[13px] text-sky-200">Nepali Farm Dispatch Standby</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 relative z-10 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={onRedeemPromo}
              className="px-8 py-4 rounded-xl bg-secondary hover:bg-orange-600 text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-xl shadow-orange-500/30 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <AppIcon name="bolt" size={20} />
              <span>Redeem Code &amp; Lock Slot</span>
            </button>

            <a
              className="px-8 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-[14px] font-bold flex items-center justify-center gap-2 transition-colors text-center"
              href="tel:+917895401724"
            >
              <AppIcon name="phone_in_talk" size={19} className="text-sky-400" />
              <span>Call Nepali Farm Desk Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Sticky Bottom Conversion Strip (Mobile) */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden shadow-[0_-8px_20px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase leading-none font-bold">
              Rishikesh Rides &amp; Rafts
            </span>
            <span className="font-numeric text-[20px] font-black text-primary leading-none mt-1">
              ₹499<span className="text-xs font-normal text-slate-500">/day onw.</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              aria-label="Call Musafir Hotline"
              className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-primary"
              href="tel:+917895401724"
            >
              <AppIcon name="call" size={20} />
            </a>
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-4 py-2.5 rounded-xl bg-secondary text-white text-[14px] font-bold flex items-center gap-1.5 shadow-lg shadow-orange-500/30 cursor-pointer"
            >
              <AppIcon name="bolt" size={17} />
              <span>Book in 60s</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full bg-slate-900 text-slate-400 pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-12 border-t border-slate-800">
        <div className="w-full max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <ResilientImage
                  src={IMAGES.logo}
                  alt="Musafir Adventure Logo"
                  className="h-8 w-8 object-contain brightness-110 rounded"
                  fallbackIcon="terrain"
                  fallbackLabel="M"
                />
                <span className="font-display text-[20px] text-white font-bold tracking-tight">
                  MUSAFIR ADVENTURES
                </span>
              </div>
              <p className="text-[15px] text-slate-400 max-w-md leading-relaxed">
                High-octane Garhwal Himalayan expeditions, certified white water rafting, and rapid
                bike dispatch from Nepali Farm Junction, Rishikesh. Safe, adrenaline-rich, verified.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold">
                <span className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 border border-slate-700 rounded text-sky-400">
                  <AppIcon name="verified" size={14} />
                  UTDB LICENSED
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 border border-slate-700 rounded text-orange-400">
                  <AppIcon name="security" size={14} />
                  100% GEAR SAFETY
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 border border-slate-700 rounded text-sky-300">
                  <AppIcon name="currency_exchange" size={14} />
                  INSTANT REFUND GUARANTEE
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[13px] text-white uppercase tracking-wider font-bold">
                Expeditions &amp; Rentals
              </span>
              <ul className="flex flex-col gap-2 text-[13px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('river-expeditions')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Brahmpuri to NIM Beach (12KM)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('river-expeditions')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Shivpuri High Waves Run (16KM)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('river-expeditions')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Marine Drive Big Rapids (24KM)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('adventures-and-rentals')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Royal Enfield Himalayan 411 Rentals
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('adventures-and-rentals')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Scooty &amp; Mountain Cruiser Dispatch
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('packages')}
                    className="hover:text-sky-400 transition-colors text-left cursor-pointer"
                  >
                    Mohanchatti Bungee Jumping
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[13px] text-white uppercase tracking-wider font-bold">
                Nepali Farm Base Camp
              </span>
              <p className="text-[13px] text-slate-400 leading-relaxed">
                Plot 14, Haridwar-Rishikesh Bypass, Nepali Farm Junction, Rishikesh, Uttarakhand
                249204
              </p>
              <a
                className="inline-flex items-center gap-1 text-[12px] font-bold text-sky-400 hover:text-sky-300 transition-colors pt-1"
                href="https://maps.google.com/?q=Nepali+Farm+Rishikesh+Uttarakhand"
                target="_blank"
                rel="noreferrer"
              >
                <AppIcon name="near_me" size={15} />
                Open GPS Direct Pin
              </a>
              <div className="mt-2 p-3 bg-slate-800 rounded-lg border border-slate-700">
                <span className="text-[10px] text-white block font-bold uppercase tracking-wider">
                  Basecamp Rapid Dispatch
                </span>
                <span className="text-[13px] text-sky-400 font-semibold">
                  Under 15 Mins to Vehicle Pickup
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[13px] text-white uppercase tracking-wider font-bold">
                Traveller Support Hotline
              </span>
              <a
                className="font-numeric text-[24px] text-sky-400 hover:text-sky-300 transition-colors leading-none font-bold"
                href="tel:+917895401724"
              >
                +91 78954 01724
              </a>
              <span className="text-[13px] text-slate-400">
                Operational 06:00 AM – 11:30 PM Everyday
              </span>
              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('live-availability')}
                  className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white hover:bg-slate-700 transition-colors text-[12px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <AppIcon name="schedule" size={15} />
                  Check Slot Matrix
                </button>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-4 py-2 rounded-lg bg-slate-800/60 border border-slate-700 text-white hover:bg-slate-700 transition-colors text-[12px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <AppIcon name="chat_bubble" size={15} />
                  Open Live Enquiry Drawer
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] border-t border-slate-800">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-slate-400">
                © 2026 Musafir Travel Rishikesh. All Rights Reserved.
              </span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-sky-400">
                Uttarakhand Tourism Authorized Expedition Operator
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[12px] font-semibold">
              <button
                type="button"
                onClick={() => setActivePolicy('safety')}
                className="hover:text-white cursor-pointer transition-colors"
              >
                Safety Guidelines
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('weather')}
                className="hover:text-white cursor-pointer transition-colors"
              >
                Weather &amp; Water Protocol
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('cancellation')}
                className="hover:text-white cursor-pointer transition-colors"
              >
                Cancellation Terms
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="hover:text-white cursor-pointer transition-colors"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Policy Modal */}
      {activePolicy && POLICY_COPY[activePolicy] && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full max-h-full overflow-y-auto p-4 sm:p-6 shadow-2xl border border-slate-200 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-[20px] font-bold text-slate-900">
                {POLICY_COPY[activePolicy].title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <AppIcon name="close" size={18} />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {POLICY_COPY[activePolicy].body}
            </p>
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              className="w-full py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
