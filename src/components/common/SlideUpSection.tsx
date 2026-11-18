import { motion } from "framer-motion";
import React from "react";

interface SlideUpSectionProps {
  children: React.ReactNode;
  className?: string;
}

const slideUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function SlideUpSection({ children, className }: SlideUpSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      // Trigger when the section's top edge is 10% above the bottom of the screen. A share of
      // the section's height (the old `amount: 0.2`) leaves a long blank gap before tall
      // sections appear on phones, and a section over five screens tall never appears at all.
      viewport={{ once: false, amount: "some", margin: "0px 0px -10% 0px" }}
      variants={slideUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}
