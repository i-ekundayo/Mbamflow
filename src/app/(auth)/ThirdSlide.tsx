import { motion } from "framer-motion";
import { Check } from "lucide-react";

const ThirdSlide = () => {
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
        Send money with just an account number.{" "}
      </h1>
      <p className="text-[#d9e0db] w-4/5">
        Check the name of the person you’re paying before you send
        anything.{" "}
      </p>
      <div className="bg-white rounded-card p-4 grid grid-cols-1 gap-4 max-w-sm">
        <p className="text-sm text-[#5b6b63]">Recipient account number</p>
        <h2 className="text-2xl font-bold text-black">2041 5590 12</h2>
        <div className="flex gap-2 text-success bg-success-bg items-center rounded-input px-4 py-2 font-bold">
          <Check className="size-4" />
          <p>Prince Ndi</p>
        </div>
        <div className="flex justify-between">
          <p className="text-sm text-[#5b6b63]">You send</p>
          <h2 className="text-2xl font-bold text-black">$50.00</h2>
        </div>
        <button className="rounded-input bg-forest text-white p-4 font-bold">
          Send money
        </button>
      </div>
    </motion.div>
  );
};

export default ThirdSlide;
