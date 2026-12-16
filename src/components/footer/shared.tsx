import { Noto_Sans } from "next/font/google";
import { Facebook, MapPin } from "lucide-react";
import { FACEBOOK_URL, SHOW_FACEBOOK } from "@/constants/footerContent";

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
