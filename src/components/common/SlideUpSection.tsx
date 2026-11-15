"use client";

import { motion } from "framer-motion";
import React from "react";

interface SlideUpSectionProps {
  children: React.ReactNode;
  className?: string;
}

const slideUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

// Reveals a section the first time it scrolls into view; it stays put afterwards so reading is not interrupted
export default function SlideUpSection({ children, className }: SlideUpSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={slideUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}
