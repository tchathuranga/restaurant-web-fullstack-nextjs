import Image from "next/image";
import Link from "next/link";
import { Noto_Sans } from "next/font/google";
import { Facebook, MapPin } from "lucide-react";
import { FACEBOOK_URL, SHOW_FACEBOOK, UBER_EATS_URL } from "@/constants/footerContent";

export const notoSans = Noto_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

// One branch name with its pin, used by both the mobile and desktop branch lists
export function BranchListItem({ name }: { name: string }) {
  return (
    <li className={`flex items-start gap-2 ${notoSans.className}`}>
      <MapPin className="w-3.5 h-3.5 text-white/80 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
      <span className="text-white/90">{name}</span>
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

export function UberEatsLink() {
  return (
    <Link href={UBER_EATS_URL} target="_blank" rel="noopener noreferrer">
      <div className="rounded-lg p-3 bg-white/15 transition-colors cursor-pointer hover:bg-white/20">
        <Image
          src="/images/icons/uber.png"
          alt="Uber Eats"
          width={56}
          height={36}
          className="object-contain hover:opacity-80 transition-opacity"
        />
      </div>
    </Link>
  );
}
