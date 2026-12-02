import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_SOFT } from "../constants";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export const Reveal = ({ children, className, delay = 0 }: RevealProps) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.7, ease: EASE_SOFT, delay }}
  >
    {children}
  </motion.div>
);
