import Image from "next/image";
import { PaisleyCorner } from "@/components/common/IndianMotifs";

export interface EventCardProps {
    events: Event[];
}

interface Event{
    icon: string;
    title: string;
    imageAlt?: string; 
}

export default function EventCardContainer({ events } : EventCardProps) {
    return (
        // Five cards in one row only fit from xl up; below that they wrap into rows of
        // three or two, and a short last row stays centred
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-6">
            {events.map((event, id) => (
                <div
                    key={id}
                    className="sv-card relative w-full overflow-hidden p-6 text-center transition-transform duration-300 hover:-translate-y-1 sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-6rem)/5)] xl:px-4"
                >
                    <PaisleyCorner className="absolute right-2 top-2 h-7 w-7 rotate-90 text-gold/40" />
                    <Image
                        src={event.icon}
                        alt={event.imageAlt || event.title}
                        width={40}
                        height={40}
                        className="mx-auto mb-4 h-10 w-10 object-contain"
                    />
                    <h3 className="sv-heading text-base">{event.title}</h3>
                </div>
            ))}
            
        </div>
    )
}
