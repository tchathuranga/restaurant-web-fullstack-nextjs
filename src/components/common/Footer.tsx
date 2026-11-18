"use client";

import Image from "next/image";
import FooterDesktop from "@/components/footer/FooterDesktop";
import FooterMobile from "@/components/footer/FooterMobile";
import { notoSans } from "@/components/footer/shared";
import { useBranches } from "@/hooks/useBranches";
import { shortBranchName } from "@/constants/branches";

export default function Footer() {
  const branches = useBranches().branches.map((branch) => shortBranchName(branch.name));

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-maroon to-maroon-deep pt-12 pb-6 text-ivory">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-gold via-saffron to-gold" />
      <Image
        src="/images/decorative/mandala-icon-left.png"
        alt=""
        className="hidden lg:block absolute left-0 top-0 h-full pointer-events-none opacity-100"
        width={180}
        height={100}
      />
      <Image
        src="/images/decorative/mandala-icon-right.png"
        alt=""
        className="hidden lg:block absolute right-0 top-0 h-full pointer-events-none opacity-100"
        width={180}
        height={100}
      />

      <div className="container mx-auto relative z-10 px-4 sm:px-6 md:px-8 lg:px-40">
        <FooterMobile branches={branches} />
        <FooterDesktop branches={branches} />

        <div className="pt-6 text-center border-t border-white/20">
          <p className={`text-xs text-white/70 ${notoSans.className}`}>
            &copy; {new Date().getFullYear()} Sri Vihar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
