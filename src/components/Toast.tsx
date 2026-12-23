"use client";

import { CheckCircle, AlertCircle, AlertTriangle, X } from "lucide-react";
import { motion, AnimatePresence, easeInOut } from "framer-motion";

type ToastProps = {
  message: string;
  type: "success" | "error" | "warning";
  onClose: () => void;
};

const Toast = ({ message, type, onClose }: ToastProps) => {
  const styles = {
    success: {
      icon: CheckCircle,
      color: "text-success",
    },
    error: {
      icon: AlertCircle,
      color: "text-danger",
    },
    warning: {
      icon: AlertTriangle,
      color: "text-gold",
    },
  };

  const Icon = styles[type].icon;

  const ToastVariant = {
    initial: {
      y: 20,
      opacity: 0,
    },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.2,
        ease: easeInOut,
      },
    },
    exit: { opacity: 0, y: 20, scale: 0.95 },
  };

  return (
    <AnimatePresence>
      <motion.div
        layout
        variants={ToastVariant}
        initial="initial"
        animate="animate"
        exit="exit"
        className="z-100 flex items-center gap-3 rounded-xl bg-foreground text-background p-4 shadow-card"
      >
        <Icon className={styles[type].color} size={22} />

        <p className="text-sm font-medium">{message}</p>

        <button onClick={onClose} aria-label="Close notification">
          <X size={18} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
