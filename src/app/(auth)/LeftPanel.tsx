"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/brand-visuals";
import FirstSlide from "./FirstSlide";
import SecondSlide from "./SecondSlide";
import ThirdSlide from "./ThirdSlide";

type ActiveSlide = "slide-1" | "slide-2" | "slide-3";

const LeftPanel = () => {
  const [show, setShow] = useState<ActiveSlide>("slide-1");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow((currentSlide) => {
        const current = Number(currentSlide.split("-")[1]);
        const next = current >= 3 ? 1 : current + 1;

        return `slide-${next}` as ActiveSlide;
      });
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [show]);

  const activeSlide = (slide: ActiveSlide) => {
    setShow(slide);
    console.log(slide);
  };

  const sliderVariant = {
    initial: { width: "10px" },
    animate: { width: "30px", transition: { duration: 0.2 } },
  };

  return (
    <section className="hidden lg:flex flex-col justify-between bg-linear-to-br from-forest-2 to-forest px-15 py-10 overflow-hidden">
      <div className="max-w-125 flex flex-col gap-2 2xl:gap-10 justify-between">
        <div className="flex flex-col gap-2">
          {/* Logo */}
          <Logo className="text-white" />

          {/* Slides */}
          <AnimatePresence mode="wait">
            {show === "slide-1" && <FirstSlide key="slide-1" />}
            {show === "slide-2" && <SecondSlide key="slide-2" />}
            {show === "slide-3" && <ThirdSlide key="slide-3" />}
          </AnimatePresence>
        </div>
      </div>

      {/* Slider dots */}
      <div className="flex gap-2 self-center">
        <motion.div
          variants={sliderVariant}
          initial="initial"
          animate={show === "slide-1" ? "animate" : "initial"}
          onClick={() => activeSlide("slide-1")}
          className={`size-2.5 rounded-full cursor-pointer ${show === "slide-1" ? "w-7.5 bg-gold" : "bg-white opacity-30"}`}
        ></motion.div>
        <motion.div
          variants={sliderVariant}
          initial="initial"
          animate={show === "slide-2" ? "animate" : "initial"}
          onClick={() => activeSlide("slide-2")}
          className={`size-2.5 rounded-full cursor-pointer ${show === "slide-2" ? "w-7.5 bg-gold" : "bg-white opacity-30"}`}
        ></motion.div>
        <motion.div
          variants={sliderVariant}
          initial="initial"
          animate={show === "slide-3" ? "animate" : "initial"}
          onClick={() => activeSlide("slide-3")}
          className={`size-2.5 rounded-full cursor-pointer ${show === "slide-3" ? "w-7.5 bg-gold" : "bg-white opacity-30"}`}
        ></motion.div>
      </div>
    </section>
  );
};

export default LeftPanel;
