import { AppIcon } from './AppIcon';

export function TrustAndJourney() {
  return (
    <>
      {/* Why 94% of Travelers Regret Waiting vs The Musafir Guarantee */}
      <section
        id="why-musafir"
        className="w-full py-16 bg-white px-5 md:px-8 border-y border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col text-center items-center gap-2 max-w-2xl mx-auto">
            <span className="text-[11px] text-secondary font-extrabold tracking-widest uppercase">
              Honest Mountain Truth
            </span>
            <h2 className="font-display text-[28px] md:text-[42px] leading-[1.1] text-slate-900 font-extrabold tracking-tight text-balance">
              Why Travelers Switch to Musafir
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Do not gamble your Garhwal mountain weekend on unverified street agents. Compare the
              difference before you arrive in Rishikesh.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Negative Column */}
            <div className="rounded-2xl bg-rose-50/50 border border-rose-200 p-6 flex flex-col justify-between gap-6 shadow-sm">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between pb-3 border-b border-rose-200 gap-2">
                  <div className="flex items-center gap-2 text-rose-700">
                    <AppIcon name="cancel" size={22} />
                    <span className="font-display text-[20px] font-bold">
                      Unregulated Street Operators
                    </span>
                  </div>
                  <span className="text-[11px] text-rose-700 bg-rose-100 border border-rose-200 px-2.5 py-0.5 rounded font-bold whitespace-nowrap">
                    High Regret Rate
                  </span>
                </div>

                <ul className="flex flex-col gap-3.5 text-[15px] text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="close" size={19} className="text-rose-600 mt-0.5" />
                    <span>
                      <strong>Overpriced surge rates:</strong> Charged double once you reach Laxman
                      Jhula or Tapovan tired with heavy luggage.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="close" size={19} className="text-rose-600 mt-0.5" />
                    <span>
                      <strong>Worn-out unserviced bikes:</strong> Bald tires, faulty mountain
                      brakes, zero breakdown support on steep curves to Chopta.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="close" size={19} className="text-rose-600 mt-0.5" />
                    <span>
                      <strong>Overcrowded rafts:</strong> Stuffed boats with uncertified seasonal
                      paddles risking Class IV rapid capsizing.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="close" size={19} className="text-rose-600 mt-0.5" />
                    <span>
                      <strong>Vague booking promises:</strong> Hidden gear fees, sudden permit
                      cancellations, no paper or digital tax receipts.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-white border border-rose-100 text-rose-800 text-[13px] text-center font-medium">
                Result: 3–4 hours wasted haggling, unsafe equipment, ruined itinerary.
              </div>
            </div>

            {/* Positive Column: The Musafir Guarantee */}
            <div className="rounded-2xl bg-sky-50/70 border-2 border-sky-300 p-6 flex flex-col justify-between gap-6 shadow-lg relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-sky-200/50 blur-2xl pointer-events-none" />

              <div className="flex flex-col gap-5 relative z-10">
                <div className="flex flex-wrap items-center justify-between pb-3 border-b border-sky-200 gap-2">
                  <div className="flex items-center gap-2 text-sky-800">
                    <AppIcon name="verified" size={22} className="text-sky-600" />
                    <span className="font-display text-[20px] font-bold">
                      The Musafir Guarantee
                    </span>
                  </div>
                  <span className="text-[11px] text-sky-800 bg-sky-100 border border-sky-300 px-2.5 py-0.5 rounded font-bold whitespace-nowrap">
                    100% Peace of Mind
                  </span>
                </div>

                <ul className="flex flex-col gap-3.5 text-[15px] text-slate-800">
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check_circle" size={19} className="text-sky-600 mt-0.5" />
                    <span>
                      <strong>100% Inspected Adventure Machines:</strong> Front-to-back pre-ride
                      diagnostics, brand new tires, dual ISI sanitized helmets.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check_circle" size={19} className="text-sky-600 mt-0.5" />
                    <span>
                      <strong>Licensed Elite River Guides:</strong> UTDB and IRF-accredited rescue
                      guides with specialized high-volume rapids experience.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check_circle" size={19} className="text-sky-600 mt-0.5" />
                    <span>
                      <strong>Direct Nepali Farm Pickup:</strong> Zero town traffic hassle. Hop off
                      your bus and hit the mountain road in 10 minutes flat.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check_circle" size={19} className="text-sky-600 mt-0.5" />
                    <span>
                      <strong>Instant WhatsApp Invoices:</strong> 100% fixed transparent pricing
                      with free date swaps up to 24 hours prior.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-primary text-white flex items-center justify-between gap-3 relative z-10 shadow-md">
                <div className="flex flex-col">
                  <span className="text-[11px] uppercase font-bold tracking-wider text-sky-100">
                    Our Himalayan Promise
                  </span>
                  <span className="text-[14px] font-bold">
                    You make memories. We handle every bolt, permit, and paddle.
                  </span>
                </div>
                <AppIcon name="handshake" size={28} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Hassle-Free Booking Journey */}
      <section className="w-full py-16 px-5 md:px-8 bg-surface">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] text-primary tracking-widest uppercase font-extrabold">
                Effortless Protocol
              </span>
              <h2 className="font-display text-[28px] md:text-[42px] leading-[1.1] text-slate-900 font-extrabold tracking-tight text-balance">
                From Phone to Ganga in 15 Minutes
              </h2>
              <p className="text-[15px] text-slate-600 max-w-xl leading-relaxed">
                No endless paperwork. No passport surrender. We engineered Uttarakhand&apos;s
                fastest mountain adventure boarding system.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-sky-50 border border-sky-200 px-3.5 py-2 rounded-lg shrink-0 w-fit">
              <AppIcon name="pin_drop" size={16} className="text-primary" />
              <span className="text-[12px] text-sky-800 font-bold whitespace-nowrap">
                Nepali Farm Base Active Right Now
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="flex flex-col justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-display text-[20px] font-bold">
                    01
                  </span>
                  <AppIcon name="touch_app" size={24} className="text-sky-600" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[20px] text-slate-900 font-bold">
                    Pick Machine or Rapid
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed">
                    Select your bike, raft distance, or jump pass online. Zero upfront advance
                    required for general weekend inquiries.
                  </p>
                </div>
              </div>
              <div className="pt-2 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-primary font-bold">
                <AppIcon name="check" size={15} />
                <span>Zero Upfront Commitment</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-xl bg-orange-100 text-secondary flex items-center justify-center font-display text-[20px] font-bold">
                    02
                  </span>
                  <AppIcon name="quickreply" size={24} className="text-secondary" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[20px] text-slate-900 font-bold">
                    Instant WhatsApp Dispatch
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed">
                    Get photos of your exact vehicle number plate, digital license verify link, and
                    customized route tips directly on WhatsApp.
                  </p>
                </div>
              </div>
              <div className="pt-2 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-secondary font-bold">
                <AppIcon name="image" size={15} />
                <span>Live Bike &amp; Gear Checklist Sent</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-display text-[20px] font-bold">
                    03
                  </span>
                  <AppIcon name="two_wheeler" size={24} className="text-sky-600" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[20px] text-slate-900 font-bold">
                    Handoff &amp; Ride Free
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed">
                    Hop off your bus at Nepali Farm Bypass junction, test ride, collect helmets, and
                    roar towards Devprayag or Marine Drive.
                  </p>
                </div>
              </div>
              <div className="pt-2 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-primary font-bold">
                <AppIcon name="verified" size={15} />
                <span>Nepali Farm or Hotel Drop</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
