"use client";

import { Logo } from "@/components/brand-visuals";
import { createAccountCards } from "@/utils/authCards";
import { div } from "framer-motion/client";

const LeftPanel = () => {
  return (
    <section className="hidden lg:flex flex-col bg-linear-to-br from-forest-2 to-forest px-15 py-10 overflow-hidden">
      <div className="max-w-125 flex flex-col gap-2 2xl:gap-10 justify-between h-full">
        {/* Logo */}
        <Logo className="text-white" />

        {/* Title and Subtitle */}
        <div className="flex flex-col gap-4">
          <h1 className="text-[clamp(2.25rem,4vw,3.75rem)] leading-none text font-bold text-white">
            Know what you’ll get before you convert.
          </h1>
          <p className="text-[#d9e0db] w-4/5">
            Keep money in every currency you need and see the rate up front.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-4">
          {createAccountCards.map((card) => (
            <div
              key={card.step}
              className={`px-3.5 py-4 rounded-chip border flex gap-3.5 items-center ${card.style}`}
            >
              <div
                className={`size-8.5 rounded-full flex items-center justify-center ${card.stepBgColor}`}
              >
                <h2 className="font-extrabold">{card.step}</h2>
              </div>
              <div className="grid gap-2">
                <p className="font-semibold">{card.title}</p>
                <small className="opacity-80">{card.subtitle}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeftPanel;
