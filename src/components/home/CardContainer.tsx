"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PaisleyCorner } from '@/components/common/IndianMotifs';

export interface CardContainerProps {
    cards: Card[];
}

export interface Card {
    icon: string;
    title: string;
    desc: string;
    imageAlt?: string;
}

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const item = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

// Value cards that arrive one after another, each with its icon in a gold medallion
const CardContainer = ({ cards }: CardContainerProps) => {
  return (
    <motion.div
      variants={grid}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {cards.map((card, idx) => (
        <motion.div
          key={idx}
          variants={item}
          whileHover={{ y: -6 }}
          className="sv-card group relative overflow-hidden p-7 text-center hover:border-gold hover:shadow-[0_22px_40px_rgba(74,18,32,0.14)]"
        >
          <PaisleyCorner className="absolute right-3 top-3 h-8 w-8 rotate-90 text-gold/50 transition-transform duration-500 group-hover:rotate-[105deg]" />
          <div className="sv-medallion mb-4">
            <Image
              src={card.icon}
              alt={card.imageAlt || card.title}
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
          </div>
          <h3 className="sv-heading mb-2 text-xl">
            {card.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-muted">{card.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default CardContainer;
