"use client";
// components/rates-section.tsx  ->  use it on Home: <RatesSection />
// Expects the starter file saved as components/rates-and-chart.tsx
import { useState } from "react";

import {
  TrendChart,
  toPercentRows,
  useRateHistory,
  useRates,
} from "@/components/rates-and-chart";

const CODES = ["EUR", "XAF", "NGN", "GBP", "GHS"];
const RANGES = ["24H", "7D", "30D"] as const;

export function RatesSection() {
  const [range, setRange] = useState<(typeof RANGES)[number]>("24H");
  const [hidden, setHidden] = useState<Record<string, boolean>>({});
  const rates = useRates("USD");
  const history = useRateHistory("USD", range);
  const rows = history.data ? toPercentRows(history.data.points, CODES) : [];

  return (
    <div className="grid gap-7 xl:grid-cols-[minmax(0,1.75fr)_minmax(300px,1fr)]">
      <section aria-labelledby="h-trend">
        <h2 id="h-trend" className="text-xl font-extrabold">
          Rate trends
        </h2>
        <p className="text-muted mb-4">
          See how each currency has moved against the US dollar.
        </p>
        <div className="bg-surface border-line rounded-card border p-5">
          <div className="mb-3 flex gap-2">
            {RANGES.map((r) => (
              <button
                key={r}
                aria-pressed={r === range}
                onClick={() => setRange(r)}
                className="rounded-full px-3 py-1 font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {r}
              </button>
            ))}
          </div>
          {history.isPending && (
            <div className="h-75 animate-pulse rounded-xl bg-line" />
          )}
          {history.isError && (
            <p role="alert" className="text-danger">
              Couldn’t load the chart.{" "}
              <button onClick={() => history.refetch()} className="underline">
                Try again
              </button>
            </p>
          )}
          {history.data && <TrendChart rows={rows} hidden={hidden} />}
          <div className="mt-3 flex flex-wrap gap-2">
            {CODES.map((c) => (
              <button
                key={c}
                aria-pressed={!hidden[c]}
                onClick={() => setHidden((h) => ({ ...h, [c]: !h[c] }))}
                style={{ borderColor: `var(--chart-${c.toLowerCase()})` }}
                className="rounded-chip border-2 px-3 py-1 font-semibold aria-[pressed=false]:opacity-40"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="h-rates">
        <h2 id="h-rates" className="text-xl font-extrabold">
          Live rates
        </h2>
        <p className="text-muted mb-4">What 1 US dollar is worth right now.</p>
        <div className="bg-surface border-line rounded-card border p-5">
          {rates.isError && rates.data && (
            <p role="alert" className="text-danger mb-3">
              Couldn’t refresh. Showing rates from the time below.{" "}
              <button onClick={() => rates.refetch()} className="underline">
                Retry
              </button>
            </p>
          )}
          {rates.isPending && (
            <div className="h-40 animate-pulse rounded-xl bg-line" />
          )}
          {rates.isError && !rates.data && (
            <p role="alert" className="text-danger">
              Rates are unavailable right now.{" "}
              <button onClick={() => rates.refetch()} className="underline">
                Try again
              </button>
            </p>
          )}
          {rates.data && (
            <>
              <ul>
                {CODES.map((c) => (
                  <li
                    key={c}
                    className="border-line flex justify-between border-b py-3 tabular-nums last:border-0"
                  >
                    <b>{c}</b>
                    <span className="font-display text-lg font-extrabold">
                      {rates.data.rates[c]}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-muted mt-3 text-sm">
                Rates taken at{" "}
                {new Date(rates.data.taken_at).toISOString().slice(11, 19)} UTC
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
