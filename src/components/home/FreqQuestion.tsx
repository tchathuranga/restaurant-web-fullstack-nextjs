'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'What are your operating hours?',
    answer: 'We are open from 10:00 AM to 10:00 PM, Monday to Sunday.'
  },
  {
    question: 'Do you take reservations?',
    answer: 'Yes, you can make reservations by calling us or through our website.'
  },
  {
    question: 'Do you cater for events?',
    answer: 'Yes, we offer catering services for events. Please contact us for more details.'
  },
  {
    question: 'Is parking available?',
    answer: 'Yes, we have parking available for our customers.'
  },
  {
    question: 'Are you available on food delivery platforms?',
    answer: 'Yes, We are Available on Uber Eats and PickMe Food.'
  }
];

export default function FreqQuestion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="relative overflow-hidden px-4 py-16">
      <div className="relative z-10">
        <SectionHeading
          className="mb-12"
          eyebrow="Helpful answers"
          title="Frequently Asked Questions"
        />
        <div className="mx-auto max-w-3xl space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`sv-card overflow-hidden ${isOpen ? 'border-gold shadow-[0_16px_34px_rgba(74,18,32,0.12)]' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className={`flex w-full items-center gap-4 px-5 py-4 text-left transition-colors sm:px-6 ${
                    isOpen ? 'bg-cream' : 'bg-ivory'
                  } hover:bg-cream`}
                >
                  <span
                    className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border text-sm font-semibold transition-colors ${
                      isOpen ? 'border-saffron bg-saffron text-ivory' : 'border-gold/60 bg-ivory text-maroon'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="flex-1 font-medium text-ink">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 text-saffron transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-gold/30 bg-parchment px-5 py-4 text-ink-muted sm:px-6 sm:pl-[4.5rem]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
