import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import SelectedCurrency from "./SelectedCurrency";

const OpenAccount = () => {
  return (
    <main className="p-[28px_clamp(20px,4vw,56px)_56px] w-full min-w-0 h-full overflow-y-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-muted font-semibold mb-3.5 hover:text-foreground"
      >
        <ChevronLeft />
        Back to Home
      </Link>
      <h1 className="font-extrabold text-[clamp(28px,3.4vw,38px)] tracking-tight leading-[1.1] mb-1.5">
        Open an account
      </h1>
      <p className="text-muted mb-6.5 max-w-[56ch]">
        Choose a currency. Every new account starts with 1,000 in demo money.
      </p>
      <SelectedCurrency />
    </main>
  );
};

export default OpenAccount;
