"use client";
// Starter code, not tested against your backend. Adjust the response shapes to match the real API.
// npm i @tanstack/react-query recharts big.js && npm i -D @types/big.js

import { useQuery } from "@tanstack/react-query";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/* ------------------------------------------------------------------ */
/* 1. LIVE RATES: poll the backend, never invent the time              */
/* ------------------------------------------------------------------ */

// GET /rates?base=USD. The PRD says rates are strings, and each response has the time it was taken.
// The field names below are an assumption. Match them to your API.
type RatesResponse = {
  base: string;
  taken_at: string;
  rates: Record<string, string>;
};

export function useRates(base = "USD") {
  return useQuery({
    queryKey: ["rates", base],
    queryFn: async (): Promise<RatesResponse> => {
      const res = await fetch(`/api/rates?base=${base}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("rates_unavailable"); // backend sends 502 external_service_error
      return res.json();
    },
    refetchInterval: 60_000, // the backend only caches for a few minutes, so 60s is plenty
    staleTime: 30_000,
    refetchOnWindowFocus: true, // refresh the moment the user comes back to the tab
    retry: 1,
    // Polling pauses by itself while the tab is hidden (refetchIntervalInBackground is false by default).
  });
}

// In the component:
//   const { data, isError, isFetching } = useRates();
//   - show data.taken_at next to every rate (the PRD requires it)
//   - if (isError && data): React Query keeps the last good data, so show it with a banner
//     like "Couldn't refresh. Showing rates from 09:30 UTC" and a Retry button
//   - if (isError && !data): show the full error state with Retry

/* ------------------------------------------------------------------ */
/* 2. RATE TRENDS: needs a history endpoint (not in the PRD yet)       */
/* ------------------------------------------------------------------ */

type Range = "24H" | "7D" | "30D";
type HistoryResponse = {
  points: { t: string; rates: Record<string, string> }[];
};

export function useRateHistory(base: string, range: Range) {
  return useQuery({
    queryKey: ["rate-history", base, range],
    queryFn: async (): Promise<HistoryResponse> => {
      const res = await fetch(
        `/api/rates/history?base=${base}&range=${range}`,
        { credentials: "include" },
      );
      if (!res.ok) throw new Error("history_unavailable");
      return res.json();
    },
    refetchInterval: 5 * 60_000,
    staleTime: 60_000,
  });
}

// Turn raw rates into "% change since the start of the period" so every currency shares one scale.
export function toPercentRows(
  points: HistoryResponse["points"],
  codes: string[],
) {
  if (!points.length) return [];
  const first = points[0].rates;
  return points.map((p) => {
    const row: Record<string, number | string> = { t: p.t };
    for (const c of codes)
      row[c] = (Number(p.rates[c]) / Number(first[c]) - 1) * 100;
    return row;
  });
}

/* ------------------------------------------------------------------ */
/* 3. THE CHART                                                        */
/* ------------------------------------------------------------------ */

// Add --chart-eur, --chart-xaf, ... to globals.css (light and dark values) so the lines follow the theme.
const LINES = ["EUR", "XAF", "NGN", "GBP", "GHS"] as const;

export function TrendChart({
  rows,
  hidden = {},
}: {
  rows: Record<string, number | string>[];
  hidden?: Record<string, boolean>;
}) {
  return (
    <div className="h-[300px] w-full">
      {" "}
      {/* ResponsiveContainer needs a parent with a height */}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={rows}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
        >
          <CartesianGrid stroke="var(--line)" vertical={false} />
          <XAxis
            dataKey="t"
            tickFormatter={(t) => new Date(t).toISOString().slice(11, 16)}
            stroke="var(--muted)"
            tickLine={false}
            minTickGap={48}
          />
          <YAxis
            tickFormatter={(v) =>
              `${Number(v) > 0 ? "+" : ""}${Number(v).toFixed(1)}%`
            }
            stroke="var(--muted)"
            tickLine={false}
            axisLine={false}
            width={52}
          />
          <ReferenceLine y={0} stroke="var(--muted)" strokeDasharray="4 4" />
          <Tooltip
            formatter={(value) => {
              const v = Number(value ?? 0); // Recharts 3 types the value as possibly undefined
              return `${v > 0 ? "+" : ""}${v.toFixed(2)}%`;
            }}
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--line)",
              borderRadius: 12,
            }}
          />
          {LINES.map((c) => (
            <Line
              key={c}
              dataKey={c}
              hide={hidden[c]}
              type="monotone"
              dot={false}
              stroke={`var(--chart-${c.toLowerCase()})`}
              strokeWidth={2.5}
              isAnimationActive={
                false
              } /* avoid re-animating on every refresh */
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. MONEY MATH: never use floats for money                           */
/* ------------------------------------------------------------------ */
import Big from "big.js";

// Preview of a conversion, from whole minor units and the rate string. Label it as an estimate.
export function previewMinor(
  amountMinor: number,
  rate: string,
  toDecimals: number,
  fromDecimals: number,
) {
  return Big(amountMinor)
    .div(Big(10).pow(fromDecimals)) // to major units
    .times(rate) // rate stays a string, so nothing is lost
    .times(Big(10).pow(toDecimals)) // back to minor units of the target currency
    .round(0, Big.roundDown)
    .toString();
}
