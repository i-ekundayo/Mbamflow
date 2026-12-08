// Needs the tokens from globals.css (bg-eur, text-eur-ink, font-display, etc.)

/** The gold logo tile with the convert arrows, plus the wordmark. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`font-display flex items-center gap-2.5 text-2xl font-extrabold tracking-tight ${className}`}
    >
      <span className="bg-gold text-gold-ink grid size-7.5 place-items-center rounded-[9px]">
        <svg
          viewBox="0 0 24 24"
          className="size-4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 8h13l-3-3M20 16H7l3 3" />
        </svg>
      </span>
      MbamFlow
    </div>
  );
}

/** Money is stored as whole minor units. Format only for display. */
function money(
  minor: number,
  currency: string,
  decimals: number,
  locale: string,
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(minor / 10 ** decimals);
}

const NOTES = [
  {
    label: "EUR account",
    minor: 92000,
    cur: "EUR",
    dec: 2,
    locale: "en-IE",
    color: "bg-xaf text-xaf-ink",
    move: "translate(150px,0) rotate(7deg)",
  },
  {
    label: "XAF account",
    minor: 600000,
    cur: "XAF",
    dec: 0,
    locale: "fr-CM",
    color: "bg-eur text-eur-ink",
    move: "translate(70px,48px) rotate(-2deg)",
  },
  {
    label: "USD account",
    minor: 100000,
    cur: "USD",
    dec: 2,
    locale: "en-US",
    color: "bg-usd text-usd-ink",
    move: "translate(0,98px) rotate(-8deg)",
  },
];

/** The fanned stack of account "notes" from the Login panel. */
export function NoteStack() {
  return (
    <div className="relative my-6 h-65" aria-hidden="true">
      {NOTES.map((n) => (
        <div
          key={n.cur}
          style={{ transform: n.move }}
          className={`absolute left-0 flex h-37.5 w-[min(360px,86%)] flex-col justify-between rounded-[18px] p-5 tabular-nums shadow-[0_18px_40px_rgba(0,0,0,0.28)] ${n.color}`}
        >
          <b className="font-display text-[15px] font-semibold opacity-80">
            {n.label}
          </b>
          <span className="font-display text-[32px] font-extrabold tracking-tight">
            {money(n.minor, n.cur, n.dec, n.locale)}
          </span>
        </div>
      ))}
    </div>
  );
}
