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
      <div className="container mx-auto px-4 py-4">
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

      <div className="container mx-auto kolam-border px-4 py-3 pb-8">
        <DesktopNav menu={menu} />
        <MobileNav menu={menu} />
      </div>

      {/* Click-away layer: sits under the open menus and closes them all */}
      {menu.anyMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={(event) => {
            if (event.target === event.currentTarget) menu.closeAllMenus();
          }}
        />
      )}
    </header>
  );
};

export default Header;
