"use client";

import { AnimatePresence } from "framer-motion";
import { useToast } from "@/utils/hooks/useToast";
import AccountCard from "../../components/AccountCard";
import Toast from "@/components/Toast";
import { accountCards } from "@/utils/dashboard/accountCards";
import { Plus } from "lucide-react";
import Link from "next/link";

const AccountCards = () => {
  const { toasts, showToast, hideToast } = useToast();
  return (
    <>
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
        <Link
          href="/open-account"
          className="inline-flex gap-2 items-center justify-center h-11.5 px-5 bg-primary rounded-input text-primary-foreground cursor-pointer font-semibold hover:scale-[1.01] transition-all duration-250"
        >
          <Plus /> <span>Open your first account</span>
        </Link>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-4">
        {accountCards.map((card) => (
          <Link href={`/account-details/${card.name}`} key={card.accountNumber}>
            <AccountCard card={card} showToast={showToast} />
          </Link>
        ))}

        <Link
          href="/open-account"
          className="border-2 border-line border-dashed bg-transparent text-center flex flex-col items-center justify-center gap-2 cursor-pointer rounded-card p-5 min-h-44 hover:border-[#243630] transition-transform group"
        >
          <span className="size-11 rounded-full bg-surface border border-line grid place-items-center">
            <Plus />
          </span>
          <b>Open another account</b>
          <small className="text-muted dark:group-hover:text-foreground">
            Each new account starts with 1,000.
          </small>
        </Link>

        {toasts && (
          <div className="fixed bottom-5 right-1/2 translate-x-1/2 z-100 flex flex-col-reverse gap-3">
            <AnimatePresence initial={false}>
              {toasts.map((toast) => (
                <Toast
                  key={toast.id}
                  message={toast.message}
                  type={toast.type}
                  onClose={() => hideToast(toast.id)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </>
  );
};

export default AccountCards;
