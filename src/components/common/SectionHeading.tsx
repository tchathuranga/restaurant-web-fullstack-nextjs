"use client";

import { motion } from "framer-motion";
import { LotusIcon } from "@/components/common/IndianMotifs";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

// Heading whose ornament draws itself in: the gold rules extend outwards and the lotus opens
export default function SectionHeading({ eyebrow, title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      className={`mx-auto max-w-3xl px-2 text-center ${className}`}
    >
      {eyebrow ? (
        <motion.p
          variants={{ hidden: { opacity: 0, letterSpacing: "0.1em" }, visible: { opacity: 1, letterSpacing: "0.32em" } }}
          transition={{ duration: 0.7, ease }}
          className="sv-eyebrow mb-2"
        >
          {eyebrow}
        </motion.p>
      ) : null}

      <motion.h2
        variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.6, ease, delay: 0.08 }}
        className="sv-heading text-[clamp(1.7rem,3vw,2.35rem)]"
      >
        {title}
      </motion.h2>

      <div className="mt-3 flex items-center justify-center gap-2 text-gold">
        <motion.span
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
          transition={{ duration: 0.7, ease, delay: 0.25 }}
          className="h-px w-8 origin-right bg-gradient-to-r from-transparent to-gold sm:w-14"
        />
        <span className="h-1.5 w-1.5 rotate-45 border border-gold bg-gold-soft" />
        <motion.span
          variants={{ hidden: { scale: 0, rotate: -40 }, visible: { scale: 1, rotate: 0 } }}
          transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.2 }}
        >
          <LotusIcon className="h-7 w-10 text-saffron" />
        </motion.span>
        <span className="h-1.5 w-1.5 rotate-45 border border-gold bg-gold-soft" />
        <motion.span
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
          transition={{ duration: 0.7, ease, delay: 0.25 }}
          className="h-px w-8 origin-left bg-gradient-to-l from-transparent to-gold sm:w-14"
        />
      </div>

      {subtitle ? (
        <motion.p
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-4 text-base leading-relaxed text-ink-muted"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
