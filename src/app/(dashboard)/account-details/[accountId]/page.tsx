import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import AccountSummary from "./AccountSummary";
import Transactions from "./Transactions";
import AccountDetails from "./AccountDetails";

const page = async ({ params }: { params: Promise<{ accountId: string }> }) => {
  const { accountId } = await params;
  return (
    <main className="p-[28px_clamp(20px,4vw,56px)_56px] w-full min-w-0 h-full overflow-y-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-muted font-semibold mb-3.5 hover:text-foreground"
      >
        <ChevronLeft />
        Back to Home
      </Link>

      <div className="flex items-center gap-3.5 mb-1.5">
        <span className="size-12 rounded-full grid place-items-center text-sm font-extrabold bg-[#2e8f6a]">
          USD
        </span>
        <h1 className="font-extrabold text-[clamp(26px,3.2vw,36px)] tracking-tight leading-[1.1]">
          US Dollar Account
        </h1>
      </div>

      <p className="text-muted mb-5.5 max-w-[60ch]">
        Your US Dollar balance, account number and everything that moved through
        it.
      </p>

      <AccountSummary accountId={accountId} />

      <div className="grid grid-cols-1 min-[1100px]:grid-cols-[minmax(0,1fr)_340px] items-start gap-8">
        <Transactions />
        <AccountDetails accountId={accountId} />
      </div>
    </main>
  );
};

export default page;
