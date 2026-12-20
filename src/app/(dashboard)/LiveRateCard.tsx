type CardProp = {
  card: {
    currency: string;
    amount: string;
  };
};

const LiveRateCard = ({ card }: CardProp) => {
  return (
    <div className="bg-surface border border-line rounded-chip px-4 py-3.5 flex flex-col gap-2">
      <small className="text-muted">
        1 USD in <span>{card.currency}</span>
      </small>
      <b className="font-extrabold text-xl">{card.amount}</b>
    </div>
  );
};

export default LiveRateCard;
