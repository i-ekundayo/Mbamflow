"use client";

import { useToast } from "@/utils/hooks/useToast";
import AccountCard from "@/components/AccountCard";
import { accountCards } from "@/utils/dashboard/accountCards";
import { AnimatePresence } from "framer-motion";
import Toast from "@/components/Toast";
import Link from "next/link";
import { ArrowLeftRight, ArrowUpRight, CreditCard } from "lucide-react";

const AccountSummary = ({ accountId }: { accountId: string }) => {
  const { toasts, showToast, hideToast } = useToast();

  const card = accountCards.find((card) => accountId === card.name);
  return (
    <div>
      {card && <AccountCard card={card} showToast={showToast} />}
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
      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3 pt-4 pb-9">
        <Link
          href="/convert"
          className="flex items-center justify-center gap-2.25 h-12.5 px-4.5 rounded-input bg-primary text-primary-foreground font-semibold cursor-pointer hover:-translate-y-0.5 hover:shadow-card duration-200 transition-all"
        >
          <ArrowLeftRight className="stroke-2 size-4.75" />
          Convert
        </Link>
        <Link
          href="/convert"
          className="flex items-center justify-center gap-2.25 h-12.5 px-4.5 rounded-input bg-surface font-semibold cursor-pointer border border-line hover:-translate-y-0.5 hover:shadow-card duration-200 transition-all"
        >
          <ArrowUpRight className="stroke-2 size-4.75" />
          Send money
        </Link>
        <Link
          href="/convert"
          className="flex items-center justify-center gap-2.25 h-12.5 px-4.5 rounded-input bg-surface font-semibold cursor-pointer border border-line hover:-translate-y-0.5 hover:shadow-card duration-200 transition-all"
        >
          <CreditCard className="stroke-2 size-4.75" />
          Fund card
        </Link>
      </div>
    </div>
  );
};

export default AccountSummary;
