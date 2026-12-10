import { motion } from "framer-motion";
import { loginCards } from "@/utils/auth/authCards";

const SecondSlide = () => {
  const slideVariant = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: {
      opacity: 0,
      x: -20,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      variants={slideVariant}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col gap-4"
    >
      <h1 className="text-[clamp(2.25rem,4vw,3.75rem)] leading-none text font-bold text-white">
        One account for every currency.
      </h1>
      <p className="text-[#d9e0db] w-4/5">
        Open the currencies you need. Each new account starts with a demo
        balance of 1,000.
      </p>

      <div className="grid grid-cols-1 gap-3">
        {loginCards.map((card) => (
          <div
            key={card.currency}
            className="bg-white/10 p-4 rounded-card border border-muted"
          >
            <div className="flex justify-between items-center gap-2">
              <div className="flex gap-2">
                <div
                  className={`${card.color} size-12.5 rounded-full flex items-center justify-center font-bold`}
                >
                  {card.currency}
                </div>
                <div className="flex flex-col justify-between">
                  <p className="text-white font-bold text-lg">{card.name}</p>
                  <p className="text-[#d9e0db]">Account {card.accountNumber}</p>
                </div>
              </div>
              <h3 className="text-2xl text-white shrink-0">{card.amount}</h3>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SecondSlide;
