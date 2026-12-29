import { CreditCard } from "lucide-react";

const Transactions = () => {
  return (
    <section>
      <div className="mb-4">
        <h2 className="font-extrabold text-xl tracking-[-0.02em]">
          Transactions
        </h2>
        <p className="text-muted mt-1">
          Everything that moved in or out of this account, newest first. Times
          are in UTC.
        </p>
      </div>
      <div className="bg-surface border border-line rounded-card shadow-card overflow-hidden">
        <ul>
          <li className="pt-3 px-5 pb-1.5 text-sm font-semibold text-muted bg-[#d9e0db59] dark:bg-[#24363059]">
            Today
          </li>
          <li className="flex items-center gap-3.5 px-5 py-3.5 tabular-nums border-b border-line">
            <span className="size-10.5 rounded-full grid place-items-center bg-[#d9e0db59] dark:bg-[#24363059]">
              <CreditCard className="size-4.75 stroke-2" />
            </span>
            <div className="flex-1 min-w-0">
              <b className="flex gap-2 items-center font-semibold leading-[1.3] flex-wrap">
                Card funding
                <span className="bg-[#f2b63247] text-warn text-[12px] rounded-[99px] py-px px-2.25">
                  Pending
                </span>
              </b>
              <small className="block text-muted text-sm">10:07 UTC</small>
            </div>
            <div className="text-right">
              <b className="block leading-[1.3] font-extrabold">−$100.00</b>
              <small className="block text-muted text-[12.5px]">
                From ₦75,000.00 at 0.000667
              </small>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Transactions;
