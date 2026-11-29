import { useState } from 'react';
import { FAQS, IMAGES, ReviewItem } from '../data/musafirData';
import { AppIcon } from './AppIcon';
import { ResilientImage } from './ResilientImage';

interface ReviewsAndLocationProps {
  reviews: ReviewItem[];
  onAddReview: (review: Omit<ReviewItem, 'id'>) => void;
}

export function ReviewsAndLocation({ reviews, onAddReview }: ReviewsAndLocationProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [tripTag, setTripTag] = useState('Shivpuri 16KM');
  const [quote, setQuote] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;
    const parts = name.trim().split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : name.trim().slice(0, 2).toUpperCase();
    onAddReview({
      tripTag,
      quote: `“${quote.trim()}”`,
      initials,
      avatarBg: 'bg-sky-100 text-sky-700',
      name: name.trim(),
      subtitle: `${city.trim() || 'Rishikesh'} • Verified Musafir Traveler`,
    });
    setName('');
    setCity('');
    setQuote('');
    setShowReviewForm(false);
    setFormNotice('Your story has been added to the mountain feed!');
    setTimeout(() => setFormNotice(null), 4000);
  };

  return (
    <>
      {/* Social Proof & Live Adventure Feed */}
      <section
        id="reviews"
        className="w-full py-16 bg-surface-container-low px-5 md:px-8 border-t border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] text-secondary tracking-widest uppercase font-extrabold">
                Raw Mountain Reviews
              </span>
              <h2 className="font-display text-[28px] md:text-[42px] leading-[1.1] text-slate-900 font-extrabold tracking-tight text-balance">
                Real Stories from Real Musafirs
              </h2>
              <p className="text-[15px] text-slate-600 max-w-xl leading-relaxed">
                Over 1,840 adventurous souls have roamed the Garhwal bends with our machines and
                guides. Here is what they experienced.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2.5 bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
                <AppIcon name="star" size={22} filled className="text-secondary" />
                <div className="flex flex-col">
                  <span className="text-[14px] font-bold text-slate-900 font-numeric">
                    4.97 / 5.0 Star Rating
                  </span>
                  <span className="text-[12px] text-slate-500">
                    Google Reviews &amp; Direct WhatsApp Logs
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="px-4 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-primary text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {showReviewForm ? 'Close Form' : 'Share Your Story'}
              </button>
            </div>
          </div>

          {formNotice && (
            <div className="px-4 py-3 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-sm font-semibold">
              {formNotice}
            </div>
          )}

          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Your Name (e.g. Kabir S.)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                placeholder="City (e.g. Delhi)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-primary"
              />
              <select
                value={tripTag}
                onChange={(e) => setTripTag(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-primary"
              >
                <option value="Chopta Circuit">Chopta Circuit</option>
                <option value="Shivpuri 16KM">Shivpuri 16KM</option>
                <option value="24KM Marine Drive">24KM Marine Drive</option>
                <option value="83m Bungee Jump">83m Bungee Jump</option>
                <option value="Solo Bike Rental">Solo Bike Rental</option>
              </select>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-primary hover:bg-sky-700 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Post Story
              </button>
              <textarea
                required
                rows={2}
                placeholder="Tell fellow Musafirs about your ride, rapid, or jump..."
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="md:col-span-4 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-primary"
              />
            </form>
          )}

          {/* Testimonial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between bg-white border border-slate-200 p-6 rounded-2xl shadow-sm"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-secondary" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <AppIcon key={idx} name="star" size={16} filled />
                      ))}
                    </div>
                    <span className="text-[11px] uppercase tracking-wider text-sky-700 font-bold">
                      {rev.tripTag}
                    </span>
                  </div>
                  <p className="text-[15px] text-slate-700 italic leading-relaxed">{rev.quote}</p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100 mt-4">
                  <div
                    className={`w-10 h-10 rounded-full font-bold flex items-center justify-center shrink-0 text-sm ${rev.avatarBg}`}
                  >
                    {rev.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold text-slate-900">{rev.name}</span>
                    <span className="text-[13px] text-slate-500">{rev.subtitle}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nepali Farm Basecamp Geo Focus & Interactive FAQ */}
      <section className="w-full py-16 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Basecamp Hub Geo Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4 bg-slate-50 border border-slate-200 p-6 rounded-2xl shadow-sm">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-secondary uppercase font-bold tracking-wider">
                Strategic Basecamp Location
              </span>
              <h3 className="font-display text-[20px] text-slate-900 font-bold">
                Nepali Farm Junction Base
              </h3>
              <p className="text-[13px] text-slate-600 leading-relaxed">
                Plot 14, Haridwar-Rishikesh Bypass, Nepali Farm Junction, Rishikesh, Uttarakhand
                249204.
              </p>
            </div>

            <div className="w-full h-48 rounded-xl shadow-inner relative overflow-hidden flex items-end border border-slate-200 bg-sky-50">
              <ResilientImage
                src={IMAGES.map}
                alt="Nepali Farm Rishikesh junction map"
                className="absolute inset-0 w-full h-full object-cover"
                fallbackIcon="map"
                fallbackLabel="Nepali Farm Bypass Hub, NH-7"
              />
              <div className="relative z-10 m-3 px-3 py-1 bg-white/95 rounded text-primary text-[11px] font-bold flex items-center gap-1 shadow-sm border border-slate-200">
                <AppIcon name="pin_drop" size={14} />
                <span>Musafir Basecamp Handoff Point</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-[13px]">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200">
                <span className="text-slate-600">From Haridwar Railway Stn</span>
                <span className="font-bold text-slate-900 font-numeric">25 Mins</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200">
                <span className="text-slate-600">From Rishikesh City Center</span>
                <span className="font-bold text-slate-900 font-numeric">12 Mins</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200">
                <span className="text-slate-600">From Jolly Grant Airport</span>
                <span className="font-bold text-slate-900 font-numeric">20 Mins</span>
              </div>
            </div>

            <a
              className="w-full py-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-primary text-[13px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
              href="https://maps.google.com/?q=Nepali+Farm+Rishikesh+Uttarakhand"
              target="_blank"
              rel="noreferrer"
            >
              <AppIcon name="near_me" size={17} />
              <span>Open Direct Google Maps Navigation</span>
            </a>
          </div>

          {/* FAQ Accordion (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
                Every Question Answered
              </span>
              <h2 className="font-display text-[26px] md:text-[36px] leading-tight text-slate-900 font-extrabold tracking-tight">
                Expedition &amp; Rental FAQs
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl bg-slate-50 border border-slate-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full p-4 text-left flex items-center justify-between gap-3 font-display text-[17px] text-slate-900 font-bold hover:text-primary transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <AppIcon
                        name="expand_more"
                        size={20}
                        className={`text-primary transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-[15px] text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
