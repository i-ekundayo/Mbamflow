"use client";
import AccountCard from "@/components/AccountCard";
import Toast from "@/components/Toast";
import { useToast } from "@/utils/hooks/useToast";
import { AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

type CardProp = {
  card: {
    name: string;
    currency: string;
    amount: string;
    accountNumber: string;
    color: string;
    currencySign?: string;
  };
};

const AccountSuccess = ({ card }: CardProp) => {
  const { toasts, showToast, hideToast } = useToast();
  return (
    <>
      <div className="size-18 rounded-full text-gold-ink bg-gold grid place-items-center mx-auto mt-2 mb-4.5">
        <Check className="size-8.5 stroke-[2.6]" />
      </div>
      <h1 className="font-extrabold text-[clamp(28px,3.4vw,38px)] tracking-tight leading-[1.1] mb-1.5">
        Your {card.name} account is open
      </h1>
      <p className="max-w-[56ch] text-muted">
        It starts with{" "}
        {card.currencySign ? `${card.currencySign}1,000.00` : "1 000 FCFA"}.
        Share the account number so friends can send you money.
      </p>
      <div className="my-5.5">
        <AccountCard card={card} showToast={showToast} />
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

export default AccountSuccess;
