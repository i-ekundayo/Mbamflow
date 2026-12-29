"use client";

import { usePathname } from "next/navigation";
import { ChevronRight, Copy } from "lucide-react";

type CardProp = {
  card: {
    name: string;
    currency: string;
    amount: string;
    accountNumber: string;
    color: string;
  };
  showToast: (
    message: string,
    type?: "success" | "error" | "warning",
    duration?: number,
  ) => void;
};

const AccountCard = ({ card, showToast }: CardProp) => {
  const pathname = usePathname();
  let clickableCard;

  if (
    pathname.includes("/open-account") ||
    pathname.includes("/account-details")
  ) {
    clickableCard = false;
  } else {
    clickableCard = true;
  }
  return (
    <>
      <div
        className={`rounded-card p-5 min-h-47.5 flex flex-col justify-between bg-linear-155 from-0% to-55% shadow-card hover:-translate-y-0.75 transition-transform duration-200 ${clickableCard ? "cursor-pointer" : ""} ${card.color} text-left`}
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="text-sm font-extrabold rounded-full bg-black/14 px-2.5 py-0.75">
              {card.name}
            </div>
            <p className=" font-semibold opacity-85">{card.currency}</p>
          </div>
          {clickableCard && <ChevronRight size={20} className="opacity-70" />}
        </div>

        <h1 className="text-[2rem] font-extrabold wrap-anywhere tracking-[-0.025] leading-[1.1]">
          {card.amount}
        </h1>

        <div className="flex justify-between items-center font-semibold opacity-85">
          <p>{card.accountNumber}</p>
          <button
            onClick={async (e) => {
              e.preventDefault();
              e.stopPropagation();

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
        </div>
      </div>
    </>
  );
};

export default AccountCard;
