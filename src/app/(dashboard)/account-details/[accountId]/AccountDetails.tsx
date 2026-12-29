"use client";

import { useToast } from "@/utils/hooks/useToast";
import { Copy } from "lucide-react";
import { accountCards } from "@/utils/dashboard/accountCards";
import { AnimatePresence } from "framer-motion";
import Toast from "@/components/Toast";

const AccountDetails = ({ accountId }: { accountId: string }) => {
  const { toasts, showToast, hideToast } = useToast();
  const card = accountCards.find((card) => accountId === card.name);
  return (
    <section>
      <div className="mb-4">
        <h2 className="font-extrabold text-xl tracking-[-0.02em]">
          Account details
        </h2>
        <p className="text-muted mt-1">
          Share the account number so others can send you money.
        </p>
      </div>

      <div className="bg-surface rounded-card shadow-card border border-line px-5 py-1.5">
        {card ? (
          <dl>
            <div className="flex justify-between items-center gap-3 py-3.5 border-b border-line">
              <dt className="text-sm text-muted whitespace-nowrap">Label</dt>
              <dd className="font-semibold text-right tabular-nums flex items-center gap-2 justify-end flex-wrap">
                US Dollar account
              </dd>
            </div>
            <div className="flex justify-between items-center gap-3 py-3.5 border-b border-line">
              <dt className="text-sm text-muted whitespace-nowrap">
                Account number
              </dt>
              <dd className="font-semibold text-right tabular-nums flex items-center gap-2 justify-end flex-wrap">
                2041 7783 06
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(card.accountNumber);

                      showToast("Account number copied!", "success");
                    } catch {
                      showToast("Failed to copy account number", "error");
                    }
                  }}
                  className="flex items-center gap-1.5 bg-black/14 rounded-lg px-2.5 py-1.25 z-2 cursor-pointer text-sm hover:bg-black/20"
                >
                  <Copy size={15} />
                  <p>Copy</p>
                </button>
              </dd>
            </div>
            <div className="flex justify-between items-center gap-3 py-3.5 border-b border-line">
              <dt className="text-sm text-muted whitespace-nowrap">Currency</dt>
              <dd className="font-semibold text-right tabular-nums flex items-center gap-2 justify-end flex-wrap">
                USD, US Dollar
              </dd>
            </div>
            <div className="flex justify-between items-center gap-3 py-3.5">
              <dt className="text-sm text-muted whitespace-nowrap">Opened</dt>
              <dd className="font-semibold text-right tabular-nums flex items-center gap-2 justify-end flex-wrap">
                Oct 2, 2026
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-danger text-center">No account found</p>
        )}
      </div>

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
    </section>
  );
};

export default AccountDetails;
