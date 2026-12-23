"use client";

import { AnimatePresence } from "framer-motion";
import { useToast } from "@/utils/hooks/useToast";
import AccountCard from "./AccountCard";
import Toast from "@/components/Toast";
import { accountCards } from "@/utils/dashboard/accountCards";
import { Plus } from "lucide-react";

const AccountCards = () => {
  const { toasts, showToast, hideToast } = useToast();
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-4">
      {accountCards.map((card) => (
        <AccountCard
          key={card.accountNumber}
          card={card}
          showToast={showToast}
        />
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
  );
};

export default AccountCards;
