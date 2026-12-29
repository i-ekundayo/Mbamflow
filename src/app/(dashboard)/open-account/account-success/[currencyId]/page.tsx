import Link from "next/link";
import { accountCards } from "@/utils/dashboard/accountCards";
import { ChevronLeft } from "lucide-react";
import AccountSuccess from "./AccountSuccess";

const OpenAccount = async ({
  params,
}: {
  params: Promise<{ currencyId: string }>;
}) => {
  const { currencyId } = await params;
  const card = accountCards.find((card) => currencyId === card.name);
  return (
    <main className="p-[28px_clamp(20px,4vw,56px)_56px] w-full min-w-0 h-full overflow-y-auto flex flex-col">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-muted font-semibold mb-3.5 hover:text-foreground"
      >
        <ChevronLeft />
        Back to Home
      </Link>
      {/* <h1 className="font-extrabold text-[clamp(28px,3.4vw,38px)] tracking-tight leading-[1.1] mb-1.5">
        Open an account
      </h1>
      <p className="text-muted mb-6.5 max-w-[56ch]">
        Choose a currency. Every new account starts with 1,000 in demo money.
      </p> */}
      <div className="max-w-130 mx-auto text-center my-auto">
        {card && <AccountSuccess card={card} />}
        <div className="grid gap-2.5">
          <Link
            href={`/account-details/${currencyId}`}
            className="flex items-center justify-center h-13 gap-2.5 w-full px-5 bg-primary rounded-input text-primary-foreground cursor-pointer font-semibold hover:scale-[1.01] transition-all duration-250"
          >
            View account
          </Link>
          <Link
            href="/open-account"
            className="flex items-center justify-center h-13 gap-2.5 w-full px-5 bg-transparent text-foreground rounded-input border border-line cursor-pointer font-semibold hover:scale-[1.01] transition-all duration-250"
          >
            Open another account
          </Link>
        </div>
      </div>
    </main>
  );
};

export default OpenAccount;
