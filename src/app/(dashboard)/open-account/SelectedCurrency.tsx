"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { openAccountCards } from "@/utils/dashboard/accountCards";
import { Check } from "lucide-react";
import { redirect } from "next/navigation";

type Currency = {
  name: string;
  currency: string;
  color: string;
  currencySign?: string;
};

const SelectedCurrency = () => {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>();
  const { pending } = useFormStatus();

  return (
    <section className="grid min-[1000px]:grid-cols-[minmax(0,1fr)_380px] gap-8 items-start">
      <fieldset className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3">
        <legend className="font-extrabold text-xl tracking-[-0.02em] mb-3.5">
          Currencies you can open
        </legend>
        {openAccountCards.map((card) => (
          <div key={card.name} className="relative">
            <input
              type="radio"
              id={card.name}
              name="currency"
              className="peer sr-only"
              value={card.name}
              checked={selectedCurrency === card}
              onChange={() => setSelectedCurrency(card)}
            />
            <label
              htmlFor={card.name}
              className="flex items-center gap-3.5 p-4 border border-line rounded-input bg-surface cursor-pointer relative transition-colors duration-150 hover:opacity-70 peer-checked:border-2 peer-checked:shadow-card peer-checked:border-primary"
            >
              <span
                className={`size-12 rounded-full grid place-items-center font-extrabold text-sm ${card.color}`}
              >
                {card.name}
              </span>
              <span>
                <b className="block font-semibold leading-tight">
                  {card.currency}
                </b>
                <small className="text-muted text-sm tabular-nums">
                  Starts with{" "}
                  {card.currencySign
                    ? `${card.currencySign}1,000.00`
                    : "1 000 FCFA"}
                </small>
              </span>
            </label>
            <span className="absolute right-5 top-1/2 -translate-y-1/2 ml-auto size-6.5 rounded-full bg-primary text-primary-foreground grid place-items-center transition-all duration-150 opacity-0 scale-[0.6] peer-checked:opacity-100 peer-checked:scale-100">
              <Check className="size-3.75" />
            </span>
          </div>
        ))}
      </fieldset>

      <div className="grid gap-4">
        {selectedCurrency ? (
          <div
            className={`${selectedCurrency.color} flex flex-col justify-between rounded-card p-5.5 shadow-card transition-colors duration-25 bg-linear-155 from-0% to-55% min-h-47.5`}
          >
            <div className="flex items-center gap-2.5">
              <span className="font-display font-extrabold text-sm rounded-[99px] px-2.5 py-0.75 bg-[#00000024]">
                {selectedCurrency.name}
              </span>
              <span className="font-semibold opacity-85">
                {selectedCurrency.currency}
              </span>
            </div>
            <h1 className="font-extrabold text-4xl tracking-tight leading-[1.1]">
              {selectedCurrency?.currencySign
                ? `${selectedCurrency.currencySign}1,000.00`
                : "1 000 FCFA"}{" "}
            </h1>
            <div className="text-sm opacity-85">
              Account number is given when you open it
            </div>
          </div>
        ) : (
          <div className="bg-transparent border-2 border-dashed border-line text-muted text-center min-h-47.5 flex flex-col items-center justify-center rounded-card p-5.5">
            <div>
              <b>Your new account</b>
              <p className="mt-1 text-sm">
                Choose a currency to see a preview.
              </p>
            </div>
          </div>
        )}
        <button
          className={`flex items-center justify-center gap-2.5 w-full h-13 px-5 bg-forest text-white font-semibold rounded-input ${selectedCurrency ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
          disabled={!selectedCurrency}
          onClick={() =>
            redirect(`/open-account/account-success/${selectedCurrency?.name}`)
          }
        >
          {pending && (
            <span className="opacity-0 size-4.5 rounded-full border-2 border-[#ffffff66] border-t-white animate-spin duration-70"></span>
          )}
          {selectedCurrency ? (
            <span>Open {selectedCurrency.name} account</span>
          ) : (
            <span>Choose a currency</span>
          )}
        </button>
        <p className="text-muted text-sm">
          You can open one account per currency. You can’t close an account in
          this demo.
        </p>
      </div>
    </section>
  );
};

export default SelectedCurrency;
