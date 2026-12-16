"use client";

import Image from "next/image";
import FooterDesktop from "@/components/footer/FooterDesktop";
import FooterMobile from "@/components/footer/FooterMobile";
import { FooterBranch, notoSans } from "@/components/footer/shared";
import { FooterOrderBranch } from "@/components/footer/FooterOrderPicker";
import { takesOnlineOrders } from "@/components/header/useHeaderMenu";
import { useBranches } from "@/hooks/useBranches";
import { branchMapUrl, shortBranchName } from "@/constants/branches";

export default function Footer() {
  const storedBranches = useBranches().branches;

  const branches: FooterBranch[] = storedBranches.map((branch) => ({
    name: shortBranchName(branch.name),
    mapUrl: branchMapUrl(branch),
  }));

  // Same branches as the header's Order Online menu
  const orderBranches: FooterOrderBranch[] = storedBranches
    .filter((branch) => takesOnlineOrders(branch.name))
    .map((branch) => ({
      id: branch._id as string,
      name: shortBranchName(branch.name),
      orderLinks: { Uber: branch.uberUrl || "", PickMe: branch.pickmeUrl || "" },
    }));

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
        <FooterMobile branches={branches} orderBranches={orderBranches} />
        <FooterDesktop branches={branches} orderBranches={orderBranches} />

        <div
          className={`flex flex-col items-center gap-2 pt-4 text-center border-t border-white/20 ${notoSans.className}`}
        >
          <p className="text-xs text-white/70">
            &copy; {new Date().getFullYear()} Sri Vihar. All rights reserved.
          </p>

          <p className="text-[8px] tracking-wide text-white/60">
            Website designed &amp; developed by{" "}
            <a
              href="https://www.dilsdigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block font-semibold text-gold transition-colors duration-300 hover:text-saffron"
            >
              Dils Digital
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-saffron transition-all duration-300 group-hover:w-full" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
