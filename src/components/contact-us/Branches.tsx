'use client';

import { Lora, Noto_Sans } from "next/font/google";
import { MapPin, Clock, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { useBranches } from "@/hooks/useBranches";

const lora = Lora({
    weight: ['400', '500', '600', '700'],
    subsets: ['latin'],
});

const notoSans = Noto_Sans({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
});

export default function Branches() {
    const { branches } = useBranches();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const checkScrollability = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    useEffect(() => {
        checkScrollability();
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener('scroll', checkScrollability);
            window.addEventListener('resize', checkScrollability);
        }
        return () => {
            if (container) {
                container.removeEventListener('scroll', checkScrollability);
            }
            window.removeEventListener('resize', checkScrollability);
        };
    }, []);

    // The branches load after the first render, so check again once the cards are in
    useEffect(() => {
        checkScrollability();
    }, [branches]);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 400;
            const currentScroll = scrollContainerRef.current.scrollLeft;
            const newScroll = direction === 'left' 
                ? currentScroll - scrollAmount 
                : currentScroll + scrollAmount;
            
            scrollContainerRef.current.scrollTo({
                left: newScroll,
                behavior: 'smooth'
            });
            
            // Check scrollability after scroll animation
            setTimeout(checkScrollability, 300);
        }
    };

    return (
        <div className="sv-band mx-auto px-6 py-12 sm:px-10 md:px-20 lg:px-30">
            <div className="mb-8 text-center">
                <p className="sv-eyebrow">Book a table</p>
                <h2 className={`sv-heading py-4 ${lora.className}`} style={{ fontSize: '34px' }}>
                    Make Your Reservation Now!
                </h2>
            </div>

            {/* Scrollable Cards Container with Navigation. From sm up the arrows sit in their
                own gutters either side of the track so they never cover a card's text */}
            <div className="relative sm:px-12">
                {/* Left Arrow */}
                {canScrollLeft && (
                    <button
                        onClick={() => scroll('left')}
                        className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-full sm:block border border-gold/40 bg-ivory p-2 shadow-lg hover:bg-cream"
                        aria-label="Scroll left"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-700" />
                    </button>
                )}

                {/* Scrollable Cards */}
                <div
                    ref={scrollContainerRef}
                    onScroll={checkScrollability}
                    className="flex snap-x snap-mandatory scroll-px-2 gap-4 overflow-x-auto pb-4 px-2 hide-scrollbar sm:snap-none sm:gap-6"
                    style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                    }}
                >
                    {branches.map((branch) => (
                        <div
                            key={branch._id}
                            className="sv-card w-[85%] max-w-85 flex-shrink-0 snap-start p-5 sm:p-6"
                        >
                            {/* Branch name, with a thin gold rule separating it from the details */}
                            <h3 className="sv-heading mb-4 border-b border-gold/30 pb-3 text-xl sm:text-2xl">
                                {branch.name}
                            </h3>

                            {/* Location */}
                            <div className="flex items-start mb-3">
                                <MapPin className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0 text-saffron" />
                                <span className={`text-ink ${notoSans.className}`} style={{ fontSize: '16px' }}>
                                    {branch.address}
                                </span>
                            </div>

                            {/* Operating Hours */}
                            <div className="flex items-start mb-3">
                                <Clock className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0 text-saffron" />
                                <span className={`text-ink ${notoSans.className}`} style={{ fontSize: '16px' }}>
                                    {branch.hours}
                                </span>
                            </div>

                            {/* Phone Number */}
                            <div className="flex items-start">
                                <Phone className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0 text-saffron" />
                                <span className={`text-ink ${notoSans.className}`} style={{ fontSize: '16px' }}>
                                    {branch.phone}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Arrow */}
                {canScrollRight && (
                    <button
                        onClick={() => scroll('right')}
                        className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-full sm:block border border-gold/40 bg-ivory p-2 shadow-lg hover:bg-cream"
                        aria-label="Scroll right"
                    >
                        <ChevronRight className="w-6 h-6 text-gray-700" />
                    </button>
                )}
            </div>
        </div>
    );
}