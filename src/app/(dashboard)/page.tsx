import AccountCard from "./AccountCard";
import { Plus } from "lucide-react";
import { accountCards } from "@/utils/dashboard/accountCards";
import { liveRateCards } from "@/utils/dashboard/liveRateCards";
import Link from "next/link";
import LiveRateCard from "./LiveRateCard";

const Home = () => {
  return (
    <main className="h-full flex-1 overflow-y-auto p-[clamp(1.25rem,4vw,3.5rem)] flex flex-col gap-10">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-0.5">
          <small className="text-muted font-medium">@prince</small>
          <h1 className="font-extrabold text-[clamp(1.75rem,3.4vw,2.375rem)] tracking-tight leading-[1.1]">
            Good morning, Prince
          </h1>
        </div>
        <div className="size-11.5 rounded-full bg-gold text-gold-ink grid place-items-center font-extrabold">
          <h2>PN</h2>
        </div>
      </div>

      {/* Your Accounts */}
      <div className="grid grid-cols-1 gap-4">
        <div className="flex justify-between items-center gap-2">
          <h3 className="text-[22px] font-extrabold tracking-[-0.02em]">
            Your accounts
          </h3>
          <button className="inline-flex gap-2 items-center justify-center h-11.5 px-5 bg-primary rounded-input text-primary-foreground cursor-pointer font-semibold hover:scale-[1.01] transition-all duration-250">
            <Plus /> Open account
          </button>
        </div>

        {/* No Accounts */}
        <div className="bg-surface border border-line rounded-card px-6 py-9 text-center max-w-130 flex flex-col gap-5 items-center">
          <div>
            <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">
              No accounts yet
            </h2>
            <p className="text-muted">
              Open your first account in any supported currency. It starts with
              1,000 in demo money.
            </p>
          </div>
          <button className="inline-flex gap-2 items-center justify-center h-11.5 px-5 bg-primary rounded-input text-primary-foreground cursor-pointer font-semibold hover:scale-[1.01] transition-all duration-250">
            <Plus /> Open your first account
          </button>
        </div>

        {/* Account Cards */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-4">
          {accountCards.map((card) => (
            <AccountCard key={card.name} card={card} />
          ))}

          <button className="border-2 border-line border-dashed bg-transparent text-center flex flex-col items-center justify-center gap-2 cursor-pointer rounded-card p-5 min-h-44 hover:border-[#243630] transition-transform group">
            <span className="size-11 rounded-full bg-surface border border-line grid place-items-center">
              <Plus />
            </span>
            <b>Open another account</b>
            <small className="text-muted dark:group-hover:text-foreground">
              Each new account starts with 1,000.
            </small>
          </button>
        </div>
      </div>

      {/* Live Rates */}
      <div className="grid grid-cols-1 gap-4">
        <div className="flex justify-between items-center gap-2">
          <h3 className="text-[22px] font-extrabold tracking-[-0.02em]">
            Live rates
          </h3>
          <Link href="" className="underline font-semibold">
            See all rates
          </Link>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
          {liveRateCards.map((card) => (
            <LiveRateCard key={card.currency} card={card} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Home;
