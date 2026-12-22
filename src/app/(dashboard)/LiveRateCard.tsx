"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { liveRateCards } from "@/utils/dashboard/liveRateCards";
import { getCurrentTime } from "@/utils/dashboard/currentTime";

const LiveRateCard = () => {
  const [updatedTime, setUpdatedTime] = useState(getCurrentTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setUpdatedTime(getCurrentTime());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="grid grid-cols-1 gap-4.5">
      <div className="flex flex-col gap-1">
        <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">
          Live rates
        </h2>
        <p className="text-muted text-[15px]">
          What 1 US dollar will worth right now. Check the rate here before you
          convert.
        </p>
      </div>

      <div className="bg-surface border border-line rounded-card p-5 shadow-card divide-y divide-line">
        <ul>
          {liveRateCards.map((card) => (
            <li
              key={card.currency}
              className="flex justify-between items-center py-3 border-b border-b-line gap-3"
            >
              <i className={`size-2.5 rounded-full ${card.color}`}></i>
              <span className="flex-1">
                <b className="font-semibold leading-tight block">
                  {card.currency}
                </b>
                <small className="text-muted text-[13px]">{card.name}</small>
              </span>
              <span className="text-right">
                <b className="block font-extrabold text-[18px] leading-tight font-display">
                  {card.currentRate}
                </b>
                <span
                  className={`font-semibold text-sm ${card.percentage > 1 ? "text-up" : "text-down"}`}
                >
                  {card.percentage > 1
                    ? `▲ +${card.percentage.toFixed(2)}`
                    : `▼ ${card.percentage.toFixed(2)}`}
                  %
                </span>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 flex-wrap mt-3.5">
          <p className="flex gap-2 items-center text-muted text-[13.5px]">
            <span className="size-2.25 rounded-full bg-up animate-[pulse_1.8s_ease-in-out_infinite]"></span>
            <span>Rates taken at {updatedTime.time} UTC</span>
          </p>
          <Link
            href={""}
            className="font-semibold underline text-[15px] whitespace-nowrap"
          >
            See all rates
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LiveRateCard;
