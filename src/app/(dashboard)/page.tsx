import Notifications from "./Notifications";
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
        </div>

        {/* Account Cards */}
        <AccountCards />
      </div>

      {/* Live Rates */}
      <RatesSection />
    </main>
  );
};

export default Home;
