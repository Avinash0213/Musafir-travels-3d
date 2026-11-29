import { useEffect, useState } from 'react';
import { BookingDrawer } from './components/BookingDrawer';
import { ExpeditionEngine } from './components/ExpeditionEngine';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PopularExpeditions } from './components/PopularExpeditions';
import { PromoAndFooter } from './components/PromoAndFooter';
import { ReviewsAndLocation } from './components/ReviewsAndLocation';
import { SubPages } from './components/SubPages';
import { TripPassesModal } from './components/TripPassesModal';
import { TrustAndJourney } from './components/TrustAndJourney';
import {
  AppPage,
  BookingDraft,
  EXPEDITION_CATEGORIES,
  ExpeditionCategory,
  HANDOFF_LOCATIONS,
  INITIAL_LIVE_SLOTS,
  INITIAL_REVIEWS,
  LiveSlotItem,
  ReviewItem,
  SavedPass,
} from './data/musafirData';

const PASSES_STORAGE_KEY = 'musafir_saved_passes_v1';

function getTomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [activeNav, setActiveNav] = useState<string>('home');
  const [pendingScrollTarget, setPendingScrollTarget] = useState<string | null>(null);

  const [draft, setDraft] = useState<BookingDraft>({
    category: 'bikes',
    variantName: EXPEDITION_CATEGORIES.bikes.variants[1].name,
    date: getTomorrowIsoDate(),
    travelers: 2,
    handoffLocation: HANDOFF_LOCATIONS[0],
    promoCode: '',
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [passesOpen, setPassesOpen] = useState(false);
  const [liveSlots, setLiveSlots] = useState<LiveSlotItem[]>(INITIAL_LIVE_SLOTS);
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);

  const [savedPasses, setSavedPasses] = useState<SavedPass[]>(() => {
    try {
      const raw = localStorage.getItem(PASSES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedPass[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PASSES_STORAGE_KEY, JSON.stringify(savedPasses));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedPasses]);

  useEffect(() => {
    if (currentPage === 'home' && pendingScrollTarget) {
      const targetId = pendingScrollTarget;
      setPendingScrollTarget(null);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, [currentPage, pendingScrollTarget]);

  const handleNavigate = (target: AppPage | 'why-musafir' | 'reviews') => {
    setActiveNav(target);
    if (target === 'why-musafir' || target === 'reviews') {
      if (currentPage !== 'home') {
        setCurrentPage('home');
        setPendingScrollTarget(target);
      } else {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateDraft = (next: Partial<BookingDraft>) => {
    setDraft((prev) => ({ ...prev, ...next }));
  };

  const handleSelectForBooking = (category: ExpeditionCategory, variantName: string) => {
    setDraft((prev) => ({
      ...prev,
      category,
      variantName,
    }));
    setDrawerOpen(true);
  };

  const handleRedeemPromo = () => {
    setDraft((prev) => ({
      ...prev,
      promoCode: 'MUSAFIR2025',
    }));
    setDrawerOpen(true);
  };

  const handleConfirmBooking = (pass: SavedPass) => {
    setSavedPasses((prev) => [pass, ...prev]);
    setLiveSlots((prev) =>
      prev.map((slot) =>
        slot.variantName === pass.variantName && slot.remaining > 0
          ? { ...slot, remaining: Math.max(0, slot.remaining - 1) }
          : slot,
      ),
    );
  };

  const handleCancelPass = (passId: string) => {
    const target = savedPasses.find((p) => p.passId === passId);
    setSavedPasses((prev) => prev.filter((p) => p.passId !== passId));
    if (target) {
      setLiveSlots((prev) =>
        prev.map((slot) =>
          slot.variantName === target.variantName && slot.remaining < slot.capacity
            ? { ...slot, remaining: slot.remaining + 1 }
            : slot,
        ),
      );
    }
  };

  const handleAddReview = (review: Omit<ReviewItem, 'id'>) => {
    setReviews((prev) => [{ ...review, id: `rev-${Date.now()}` }, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeNav={activeNav}
        onNavigate={handleNavigate}
        onOpenBooking={() => setDrawerOpen(true)}
        onOpenPasses={() => setPassesOpen(true)}
        savedPassCount={savedPasses.length}
      />

      <main className="w-full flex-1">
        {currentPage === 'home' ? (
          <div className="flex flex-col w-full">
            <HeroSection
              onOpenBooking={() => setDrawerOpen(true)}
              onJumpToSlots={() => handleNavigate('live-availability')}
            />
            <ExpeditionEngine
              draft={draft}
              onUpdateDraft={handleUpdateDraft}
              onOpenBookingWithDraft={() => setDrawerOpen(true)}
            />
            <PopularExpeditions onSelectExpedition={handleSelectForBooking} />
            <TrustAndJourney />
            <ReviewsAndLocation reviews={reviews} onAddReview={handleAddReview} />
          </div>
        ) : (
          <SubPages
            page={currentPage}
            liveSlots={liveSlots}
            onBackHome={() => handleNavigate('home')}
            onSelectForBooking={handleSelectForBooking}
          />
        )}
      </main>

      <PromoAndFooter
        onRedeemPromo={handleRedeemPromo}
        onNavigate={handleNavigate}
        onOpenBooking={() => setDrawerOpen(true)}
      />

      <BookingDrawer
        open={drawerOpen}
        draft={draft}
        onUpdateDraft={handleUpdateDraft}
        onClose={() => setDrawerOpen(false)}
        onConfirmBooking={handleConfirmBooking}
      />

      <TripPassesModal
        open={passesOpen}
        passes={savedPasses}
        onClose={() => setPassesOpen(false)}
        onCancelPass={handleCancelPass}
        onBookNew={() => setDrawerOpen(true)}
      />
    </div>
  );
}
