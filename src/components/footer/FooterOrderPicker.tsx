"use client";

import Image from "next/image";
import { PointerEvent, useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { OrderOption } from "@/components/header/useHeaderMenu";
import { notoSans } from "@/components/footer/shared";
import { useHoverMenu } from "@/hooks/useHoverMenu";

export interface FooterOrderBranch {
  id: string;
  name: string;
  orderLinks: Record<OrderOption, string>;
}

const PLATFORMS: { option: OrderOption; label: string; logo: string }[] = [
  { option: "Uber", label: "Uber Eats", logo: "/images/icons/uber.png" },
  { option: "PickMe", label: "PickMe Food", logo: "/images/icons/pickme.jpg" },
];

interface FooterOrderPickerProps {
  branches: FooterOrderBranch[];
  // Wrapper width, and the layout of the two platform buttons (stacked on desktop, side by side on mobile)
  className?: string;
  buttonsClassName: string;
}

// "Order Now" buttons: choosing a platform lists the branches that take orders on it, like the header's Order Online menu
export default function FooterOrderPicker({ branches, className = "", buttonsClassName }: FooterOrderPickerProps) {
  const [openOption, setOpenOption] = useState<OrderOption | null>(null);
  const panelId = useId();
  // The list closes shortly after the mouse leaves the buttons and the list
  const hover = useHoverMenu(() => setOpenOption(null));

  // A mouse over a platform button opens its list straight away when none is open. Switching from an open list
  // waits until the mouse rests on the other button: on desktop the buttons are stacked above the list, so the
  // mouse passes over PickMe on its way down to the Uber Eats list.
  const switchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelSwitch = () => {
    if (switchTimer.current) clearTimeout(switchTimer.current);
    switchTimer.current = null;
  };
  useEffect(() => cancelSwitch, []);

  const onPlatformPointerEnter = (option: OrderOption) => (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelSwitch();
    if (openOption === null) setOpenOption(option);
    else if (openOption !== option) switchTimer.current = setTimeout(() => setOpenOption(option), 300);
  };

  const openPlatform = PLATFORMS.find((platform) => platform.option === openOption);
  const availableBranches = openOption ? branches.filter((branch) => branch.orderLinks[openOption]) : [];

  return (
    <div {...hover} className={className}>
      <div className={buttonsClassName}>
        {PLATFORMS.map((platform) => (
          <OrderPlatformButton
            key={platform.option}
            label={platform.label}
            logo={platform.logo}
            active={openOption === platform.option}
            controls={panelId}
            onClick={() => setOpenOption((current) => (current === platform.option ? null : platform.option))}
            onPointerEnter={onPlatformPointerEnter(platform.option)}
            onPointerLeave={cancelSwitch}
          />
        ))}
      </div>

      {openPlatform && (
        <div
          id={panelId}
          className={`mt-3 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm ${notoSans.className}`}
        >
          <p className="mb-2 text-[10px] uppercase tracking-widest text-white/60">
            Choose a branch for {openPlatform.label}
          </p>
          {availableBranches.length > 0 ? (
            <ul className="space-y-1.5">
              {availableBranches.map((branch) => (
                <li key={branch.id}>
                  <a
                    href={branch.orderLinks[openPlatform.option]}
                    target="_blank"
                    rel="noopener noreferrer"
                    // Reset so the next visit to these buttons starts from the platform choice again
                    onClick={() => setOpenOption(null)}
                    aria-label={`Order from Sri Vihar ${branch.name} on ${openPlatform.label} (opens in a new tab)`}
                    className="group flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition-colors duration-300 hover:border-gold/70 hover:bg-white/15 hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <span>{branch.name}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 flex-shrink-0 text-white/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-soft"
                      strokeWidth={2}
                    />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-white/70">No branches take {openPlatform.label} orders right now.</p>
          )}
        </div>
      )}
    </div>
  );
}

interface OrderPlatformButtonProps {
  label: string;
  logo: string;
  active: boolean;
  controls: string;
  onClick: () => void;
  onPointerEnter: (event: PointerEvent) => void;
  onPointerLeave: () => void;
}

// Card-style button for a delivery platform: logo tile, label and a chevron that turns while its branch list is open
function OrderPlatformButton({
  label,
  logo,
  active,
  controls,
  onClick,
  onPointerEnter,
  onPointerLeave,
}: OrderPlatformButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      aria-expanded={active}
      aria-controls={controls}
      className={`group relative flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl border py-2 pl-2 pr-3 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:bg-white/15 hover:shadow-lg hover:shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maroon active:translate-y-0 ${
        active ? "border-gold/70 bg-white/15" : "border-white/15 bg-white/10"
      } ${notoSans.className}`}
    >
      {/* Soft shine that sweeps across the card on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-700 group-hover:left-[120%]"
      />

      <span className="flex h-10 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 shadow-inner transition-transform duration-300 group-hover:scale-105">
        <Image src={logo} alt="" width={40} height={32} className="h-full w-full object-contain" />
      </span>

      <span className="flex flex-1 flex-col text-left leading-tight">
        <span className="text-[10px] uppercase tracking-widest text-white/60">Order on</span>
        <span
          className={`text-sm font-semibold transition-colors duration-300 group-hover:text-gold-soft ${
            active ? "text-gold-soft" : "text-white"
          }`}
        >
          {label}
        </span>
      </span>

      <ChevronDown
        aria-hidden="true"
        className={`h-4 w-4 flex-shrink-0 transition-all duration-300 group-hover:text-gold-soft ${
          active ? "rotate-180 text-gold-soft" : "text-white/50"
        }`}
        strokeWidth={2}
      />
    </button>
  );
}
