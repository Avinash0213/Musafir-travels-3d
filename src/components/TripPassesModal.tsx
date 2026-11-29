import { SavedPass } from '../data/musafirData';
import { AppIcon } from './AppIcon';

interface TripPassesModalProps {
  open: boolean;
  passes: SavedPass[];
  onClose: () => void;
  onCancelPass: (passId: string) => void;
  onBookNew: () => void;
}

export function TripPassesModal({
  open,
  passes,
  onClose,
  onCancelPass,
  onBookNew,
}: TripPassesModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full max-h-[85dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-extrabold text-primary uppercase tracking-wider">
              Nepali Farm Basecamp
            </span>
            <h3 className="font-display text-[20px] font-bold text-slate-900">
              My Locked Trip Passes
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip passes"
            className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <AppIcon name="close" size={18} />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 flex flex-col gap-4">
          {passes.length === 0 ? (
            <div className="text-center py-8 flex flex-col items-center gap-3">
              <AppIcon name="confirmation_number" size={36} className="text-slate-300" />
              <p className="text-sm text-slate-600 max-w-xs">
                No locked adventure passes yet. Reserve a Himalayan bike, Shivpuri rafting run, or
                83m bungee slot with zero upfront advance.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookNew();
                }}
                className="px-5 py-2.5 rounded-xl bg-secondary hover:bg-orange-600 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Lock Your First Slot
              </button>
            </div>
          ) : (
            passes.map((pass) => {
              const waText = encodeURIComponent(
                `Hi Musafir! Following up on pass ${pass.passId}: ${pass.variantName} on ${pass.date} for ${pass.travelers} person(s).`,
              );
              return (
                <div
                  key={pass.passId}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-numeric text-xs font-bold text-primary bg-sky-50 border border-sky-200 px-2 py-0.5 rounded">
                      {pass.passId}
                    </span>
                    <span className="text-xs font-bold text-emerald-700">{pass.status}</span>
                  </div>

                  <div>
                    <h4 className="font-display text-[17px] font-bold text-slate-900">
                      {pass.variantName}
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {pass.date} · {pass.travelers}{' '}
                      {pass.travelers === 1 ? 'Musafir' : 'Musafirs'} · {pass.handoffLocation}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/70">
                    <span className="font-numeric text-[18px] font-black text-slate-900">
                      ₹{pass.totalPrice.toLocaleString('en-IN')}
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/917895401724?text=${waText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-bold hover:bg-sky-700 transition-colors"
                      >
                        WhatsApp Desk
                      </a>
                      <button
                        type="button"
                        onClick={() => onCancelPass(pass.passId)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        Cancel Free
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
