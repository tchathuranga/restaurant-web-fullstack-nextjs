"use client";

import Image from "next/image";
import Link from "next/link";
import DesktopNav from "@/components/header/DesktopNav";
import MobileNav from "@/components/header/MobileNav";
import { useHeaderMenu } from "@/components/header/useHeaderMenu";

const Header = () => {
  const menu = useHeaderMenu();

  return (
    <header className="relative z-50 border-b  bg-ivory/95 backdrop-blur-md">
      <div className="container mx-auto px-4 pt-2 pb-4 lg:pb-0">
        <div className="flex justify-center">
          <Link href="/" className="cursor-pointer" onClick={() => menu.setActiveLink("")}>
            <Image
              src="/images/Logo/Logo.png"
              alt="Sri Vihar Logo"
              width={200}
              height={60}
              className="object-contain lg:w-[300px] lg:h-[100px]"
              priority
            />
          </Link>
        </div>
      </div>

      <div className="container mx-auto kolam-border px-4 pt-3 pb-5 lg:-mt-2 lg:pt-0">
        <DesktopNav menu={menu} />
        <MobileNav menu={menu} />
      </div>
    </header>
  );
};

export default Header;
