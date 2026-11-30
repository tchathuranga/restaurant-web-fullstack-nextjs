import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BranchHoursList, OrderBranchList, OrderOptionLinks } from "@/components/header/BranchPanels";
import { ChevronDownIcon, ClockIcon } from "@/components/header/icons";
import { HeaderMenu } from "@/components/header/useHeaderMenu";

const linkClass = (active: boolean) => (active ? "text-saffron" : "text-ink hover:text-saffron");

// Header row for small screens: branches, ordering and a hamburger that opens the link list
export default function MobileNav({ menu }: { menu: HeaderMenu }) {
  // Links sit above the click-away overlay, so stop the click from also reaching it
  const goTo = (name: string) => (event: React.MouseEvent) => {
    event.stopPropagation();
    menu.setActiveLink(name);
    menu.closeMobileMenu();
  };

  return (
    <>
      <div className="lg:hidden flex items-center justify-between">
        <div className="relative">
          <button onClick={menu.toggleOpeningHours} className="sv-btn-outline whitespace-nowrap px-3 text-xs sm:text-sm">
            <ClockIcon className="w-3 h-3 shrink-0 sm:w-4 sm:h-4" />
            <span>Branches</span>
          </button>

          {menu.showOpeningHours && (
            <div className="absolute top-full left-0 z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-gold/40 bg-ivory shadow-lg">
              <BranchHoursList branches={menu.branches} />
            </div>
          )}
        </div>

        {/* Fills the gap on phones; on tablets it keeps its natural width next to the menu button */}
        <div className="relative ml-2 flex-1 sm:ml-auto sm:flex-none">
          <button
            type="button"
            onClick={menu.toggleOrderOnline}
            className="sv-btn w-full whitespace-nowrap px-3 text-xs sm:px-5 sm:text-sm"
          >
            <ShoppingBag size={16} className="shrink-0 text-white" />
            <span>Order Online</span>
          </button>

          {menu.showOrderOnline && (
            <div className="fixed left-1/2 top-20 z-50 max-h-[calc(100dvh-6rem)] w-[min(92vw,26rem)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-gold/40 bg-ivory shadow-lg">
              <div className="p-4">
                <h3 className="sv-heading mb-3 text-lg">Order Online</h3>
                <OrderBranchList
                  branches={menu.orderBranches}
                  selectedId={menu.selectedOrderBranch}
                  onToggle={menu.toggleOrderBranch}
                />
                {menu.selectedBranch && (
                  <div className="mt-4 rounded-2xl border border-gold/30 bg-cream/70 p-3">
                    <p className="sv-eyebrow mb-2">Choose delivery option</p>
                    <OrderOptionLinks branch={menu.selectedBranch} onSelect={menu.closeOrderOnline} />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={menu.toggleMobileMenu}
          aria-label={menu.showMobileMenu ? "Close menu" : "Open menu"}
          className="ml-1 p-2 text-ink hover:text-saffron transition-colors"
        >
          {menu.showMobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menu.showMobileMenu && (
        <div className="relative z-50 mt-4 rounded-2xl border border-gold/40 bg-ivory shadow-lg lg:hidden">
          <div className="py-2">
            <Link
              href="/"
              onClick={goTo("Home")}
              className={`block px-4 py-2.5 text-sm font-medium transition-colors ${linkClass(
                menu.activeLink === "Home",
              )}`}
            >
              Home
            </Link>

            <div className="relative">
              <div className="flex items-center justify-between px-4 py-2">
                <Link
                  href="/food-menu"
                  onClick={goTo("Food Menu")}
                  className={`text-sm font-medium transition-colors ${linkClass(menu.activeLink === "Food Menu")}`}
                >
                  Food Menu
                </Link>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    menu.toggleFoodMenu();
                  }}
                  className="p-1 text-ink hover:text-saffron transition-colors"
                >
                  <ChevronDownIcon className="w-4 h-4" />
                </button>
              </div>

              {menu.showFoodMenu && (
                <div className="border-t border-gold/30 bg-cream/60">
                  {menu.foodMenuItems.map((item) => (
                    <Link
                      key={item.name}
                      href={`/food-menu?category=${encodeURIComponent(item.name)}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        menu.handleFoodMenuItemClick(event, item.name);
                      }}
                      className="block px-8 py-2.5 text-sm text-ink-muted transition-colors hover:bg-cream hover:text-maroon"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {menu.navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={goTo(link.name)}
                className={`block px-4 py-2.5 text-sm font-medium transition-colors ${linkClass(
                  menu.activeLink === link.name,
                )}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
