import Notifications from "./Notifications";
import { Plus } from "lucide-react";
import { getCurrentDate } from "@/utils/dashboard/currentDate";
import { getCurrentTime } from "@/utils/dashboard/currentTime";
import { RatesSection } from "./RatesSection";
import AccountCards from "./AccountCards";

const Home = () => {
  const today = getCurrentDate();
  const greeting = getCurrentTime();

  return (
    <main className="h-full flex-1 overflow-y-auto p-[calc(32px+env(safe-area-inset-top,0px))_32px_calc(104px+env(safe-area-inset-bottom,0px))] flex flex-col gap-10">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-0.5">
          <small className="text-muted font-medium">{today}</small>
          <h1 className="font-extrabold text-[clamp(1.75rem,3.4vw,2.375rem)] tracking-tight leading-[1.1]">
            {greeting.greeting}, Prince
          </h1>
        </div>
        <div className="flex items-center gap-3.5">
          <Notifications />

          <div className="hidden md:flex flex-col justify-between text-right">
            <b className="font-semibold">Prince Ngwa</b>
            <small className="text-muted">@prince</small>
          </div>
          <div className="size-11.5 rounded-full bg-gold text-gold-ink grid place-items-center font-extrabold">
            <h2>PN</h2>
          </div>
        </div>
      </div>

      {/* Your Accounts */}
      <div className="grid grid-cols-1 gap-4">
        <div className="flex justify-between items-center gap-2">
          <div>
            <h3 className="text-xl font-extrabold tracking-[-0.02em]">
              Your accounts
            </h3>
            <p className="text-muted max-w-[60ch] mt-1">
              Your balance in each currency you hold. Select an account to see
              its details and transactions.
            </p>
          </div>

          {/* <button className="inline-flex gap-2 items-center justify-center h-11.5 px-5 bg-primary rounded-input text-primary-foreground cursor-pointer font-semibold hover:scale-[1.01] transition-all duration-250">
            <Plus /> Open account
          </button> */}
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
        <AccountCards />
      </div>

      {/* Live Rates */}
      {/* <div className="grid lg:grid-cols-3 gap-7">
        // Rate trends
        <section className="lg:col-span-2 grid gap-4.5">
          <div className="flex flex-col gap-1">
            <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">
              Rate trends
            </h2>
            <p className="text-muted text-[15px]">
              See how each currency has moved against the US dollar. Pick a
              period or tap a currency to show or hide its line.
            </p>
          </div>
          <div className="bg-surface border border-line rounded-card p-5 shadow-card"></div>
        </section>

        // Live rates
        <LiveRateCard />
      </div> */}
      <RatesSection />
    </main>
  );
};

export default Home;
