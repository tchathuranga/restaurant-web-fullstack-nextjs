"use client";

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { NextFont } from 'next/dist/compiled/@next/font';

interface BannerButton {
  text: string;
  href: string;
  variant: 'primary' | 'secondary';
}

interface BannerContent {
  title?: string;
  subtitle?: string;
  buttons?: BannerButton[];
  titleFont?: NextFont;
  subtitleFont?: NextFont;
  titleFontSize?: string;
  subtitleFontSize?: string;
}

interface BannerProps {
  content?: BannerContent;
  singleImage?: string;
  sliderImages?: string[];
}

const SLIDE_MS = 5000;
const SWIPE_PX = 45;

const textIn = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const Banner = ({ content, singleImage, sliderImages }: BannerProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides = singleImage ? [singleImage] : sliderImages || [];
  const isSlider = slides.length > 1;

  const nextSlide = useCallback(
    () => setCurrentSlide((prev) => (prev + 1) % slides.length),
    [slides.length],
  );
  const prevSlide = useCallback(
    () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length),
    [slides.length],
  );

  // Restarting the timer on every change gives each slide its full time, including after a manual move
  useEffect(() => {
    if (!isSlider || paused) return;
    const timer = setTimeout(nextSlide, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [currentSlide, isSlider, paused, nextSlide]);

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (!isSlider || Math.abs(distance) < SWIPE_PX) return;
    if (distance < 0) nextSlide();
    else prevSlide();
  };

  const scrollPastBanner = (event: React.MouseEvent<HTMLButtonElement>) => {
    const banner = event.currentTarget.closest('[data-banner]');
    if (banner) window.scrollTo({ top: banner.getBoundingClientRect().bottom + window.scrollY, behavior: 'smooth' });
  };

  return (
    <div
      data-banner
      role={isSlider ? 'region' : undefined}
      aria-roledescription={isSlider ? 'carousel' : undefined}
      tabIndex={isSlider ? 0 : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
      onKeyDown={(event) => {
        if (!isSlider) return;
        if (event.key === 'ArrowRight') nextSlide();
        if (event.key === 'ArrowLeft') prevSlide();
      }}
      className="group/banner relative w-full max-h-[95vh] overflow-hidden sm:max-h-[80vh]"
    >
      <div className="relative h-auto w-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            aria-hidden={index !== currentSlide}
            className={`transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            } ${index !== currentSlide ? 'absolute inset-0' : ''}`}
          >
            <Image
              src={slide}
              alt={`Sri Vihar Restaurant Slide ${index + 1}`}
              width={1920}
              height={1080}
              priority={index === 0}
              className={`object-cover sm:object-contain max-h-[95vh] sm:max-h-[80vh] min-h-[60vh] sm:min-h-auto ${
                index === currentSlide ? 'sv-kenburns' : ''
              }`}
            />
          </div>
        ))}
      </div>

      {isSlider && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-gold-soft/50 bg-maroon/70 p-2.5 text-ivory transition-all hover:scale-110 hover:bg-saffron active:scale-95 sm:opacity-70 sm:group-hover/banner:opacity-100"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-gold-soft/50 bg-maroon/70 p-2.5 text-ivory transition-all hover:scale-110 hover:bg-saffron active:scale-95 sm:opacity-70 sm:group-hover/banner:opacity-100"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* The active indicator stretches into a bar that fills while its slide is showing */}
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {slides.map((_, index) => {
              const active = index === currentSlide;
              return (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={active}
                  className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-500 ${
                    active ? 'w-9 bg-ivory/40' : 'w-2.5 bg-ivory/50 hover:bg-ivory/80'
                  }`}
                >
                  {active && (
                    <span
                      key={`${currentSlide}-${paused}`}
                      className="sv-progress-fill absolute inset-0 rounded-full bg-gold-soft"
                      style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}

      {content && (
        <div className="banner-vignette absolute inset-0 z-10 flex items-center justify-center px-4">
          <div className="w-full max-w-4xl text-center text-ivory">
            {content.title && (
              <motion.h1
                variants={textIn}
                initial="hidden"
                animate="visible"
                custom={0.15}
                className={`mb-4 font-display lg:mb-6 ${content.titleFontSize} ${content.titleFont?.className}`}
                style={{
                  fontSize: "clamp(34px, 6vw, 58px)",
                  lineHeight: "1.15",
                  letterSpacing: "1px",
                  color: "#F8EDE3",
                  textShadow: "0 3px 18px rgba(44,24,16,0.45)",
                }}
              >
                {content.title}
              </motion.h1>
            )}

            {content.subtitle && (
              <motion.p
                variants={textIn}
                initial="hidden"
                animate="visible"
                custom={0.35}
                className={`mb-6 inline-block rounded-full border border-gold/40 bg-maroon/35 px-5 py-2.5 backdrop-blur-sm lg:mb-8 ${content.subtitleFont?.className}`}
                style={{
                  fontSize: "clamp(16px, 2.6vw, 22px)",
                  lineHeight: "1.45",
                  color: "#FFF8F0",
                }}
              >
                {content.subtitle}
              </motion.p>
            )}

            {content.buttons && content.buttons.length > 0 && (
              <motion.div
                variants={textIn}
                initial="hidden"
                animate="visible"
                custom={0.55}
                className="flex flex-col items-center justify-center gap-3 sm:flex-row"
              >
                {content.buttons.map((button, index) => (
                  <a
                    key={index}
                    href={button.href}
                    className={`w-full text-center text-sm font-semibold sm:w-auto sm:text-base ${
                      button.variant === "primary" ? "sv-btn" : "sv-btn-outline border-ivory text-ivory"
                    }`}
                  >
                    {button.text}
                  </a>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={scrollPastBanner}
        aria-label="Scroll to content"
        className="sv-float absolute bottom-14 left-1/2 z-20 hidden -translate-x-1/2 rounded-full border border-gold-soft/60 bg-maroon/40 p-1.5 text-ivory backdrop-blur-sm transition-colors hover:bg-saffron xl:block"
      >
        <ChevronDown size={20} />
      </button>
    </div>
  );
};

export default Banner;
