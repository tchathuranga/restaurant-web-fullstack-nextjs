import Image from "next/image";
import { Noto_Sans } from "next/font/google";
import { ArrowUpRight, Facebook, MapPin } from "lucide-react";
import { FACEBOOK_URL, PICKME_FOOD_URL, SHOW_FACEBOOK, UBER_EATS_URL } from "@/constants/footerContent";

export const notoSans = Noto_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export interface FooterBranch {
  name: string;
  mapUrl: string;
}

// One branch name with its pin, used by both the mobile and desktop branch lists; opens the branch in Google Maps
export function BranchListItem({ branch }: { branch: FooterBranch }) {
  return (
    <li className={notoSans.className}>
      <a
        href={branch.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`Open ${branch.name} in Google Maps`}
        aria-label={`${branch.name} branch: open in Google Maps (opens in a new tab)`}
        className="group inline-flex items-start gap-2 rounded text-white/90 transition-colors duration-300 hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maroon"
      >
        <MapPin
          className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-white/80 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-gold-soft"
          strokeWidth={1.5}
        />
        <span className="underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-gold-soft/60">
          {branch.name}
        </span>
      </a>
    </li>
  );
}

// Renders nothing while SHOW_FACEBOOK is off
export function FacebookLink({ className }: { className: string }) {
  if (!SHOW_FACEBOOK) return null;
  return (
    <a href={FACEBOOK_URL} className={className}>
      <Facebook className="w-4 h-4" strokeWidth={1.5} fill="currentColor" />
    </a>
  );
}

type OrderPlatformLinkProps = {
  href: string;
  logo: string;
  platform: string;
};

// Card-style button for a delivery platform: logo tile, label and an arrow that nudges on hover
function OrderPlatformLink({ href, logo, platform }: OrderPlatformLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order from Sri Vihar on ${platform} (opens in a new tab)`}
      className={`group relative flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-white/15 bg-white/10 py-2 pl-2 pr-3 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:bg-white/15 hover:shadow-lg hover:shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maroon active:translate-y-0 ${notoSans.className}`}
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
        <span className="text-sm font-semibold text-white transition-colors duration-300 group-hover:text-gold-soft">
          {platform}
        </span>
      </span>

      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 flex-shrink-0 text-white/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-soft"
        strokeWidth={2}
      />
    </a>
  );
}

export function UberEatsLink() {
  return <OrderPlatformLink href={UBER_EATS_URL} logo="/images/icons/uber.png" platform="Uber Eats" />;
}

export function PickMeLink() {
  return <OrderPlatformLink href={PICKME_FOOD_URL} logo="/images/icons/pickme.jpg" platform="PickMe Food" />;
}
