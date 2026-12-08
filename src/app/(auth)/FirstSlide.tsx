import { motion } from "framer-motion";
import { NoteStack } from "@/components/brand-visuals";

const FirstSlide = () => {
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
        Know what you’ll get before you convert.
      </h1>
      <p className="text-[#d9e0db] w-4/5">
        Keep money in every currency you need and see the rate up front.
      </p>
      <NoteStack />
      <div className="flex gap-3 items-center bg-forest-2 rounded-card px-4 py-2 self-start border border-muted">
        <p className="text-white">1 USD = 0.92 EUR</p>
        <p className="text-[#d9e0db]">
          <span className="text-sm">Rate taken </span> 09:30 UTC
        </p>
      </div>
    </motion.div>
  );
};

export default FirstSlide;
