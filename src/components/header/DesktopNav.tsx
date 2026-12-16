import { PointerEvent } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { BranchHoursList, OrderBranchList, OrderOptionLinks } from "@/components/header/BranchPanels";
import { ChevronDownIcon, ClockIcon } from "@/components/header/icons";
import { HeaderMenu } from "@/components/header/useHeaderMenu";

const linkClass = (active: boolean) => (active ? "text-saffron" : "text-ink hover:text-saffron");

// Hover opens a menu only for a real mouse. A tap on a touch screen fires a hover and then a
// click, which would open the menu and close it again straight away.
const onMouseHover = (open: () => void) => (event: PointerEvent) => {
  if (event.pointerType === "mouse") open();
};

// Header row for large screens: opening hours on the left, links in the centre, ordering on the right.
// The grid's side columns share the space left by the links, so the buttons can never run into them.
export default function DesktopNav({ menu }: { menu: HeaderMenu }) {
  return (
    <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center gap-4">
      <div data-header-menu className="relative justify-self-start">
        <button
          onClick={menu.toggleOpeningHours}
          onPointerEnter={onMouseHover(menu.openOpeningHours)}
          className="sv-btn-outline whitespace-nowrap text-sm"
        >
          <ClockIcon className="w-4 h-4 shrink-0" />
          <span className="xl:hidden">Opening hours</span>
          <span className="hidden xl:inline">Opening hours</span>
        </button>

        {menu.showOpeningHours && (
          <div className="absolute top-full left-0 z-50 mt-2 w-[28rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl border border-gold/40 bg-ivory shadow-xl">
            <BranchHoursList branches={menu.branches} addressClassName="pr-18" />
          </div>
        )}
      </div>

      <nav className="flex items-center gap-5 xl:gap-8">
        <div data-header-menu className="relative">
          <div className="flex items-center">
            <Link
              href="/food-menu"
              onClick={() => menu.setActiveLink("Food Menu")}
              onPointerEnter={onMouseHover(menu.openFoodMenu)}
              className={`whitespace-nowrap text-sm font-medium tracking-wide transition-colors ${linkClass(
                menu.activeLink === "Food Menu",
              )}`}
            >
              Food Menu
            </Link>
            <button
              onClick={menu.toggleFoodMenu}
              aria-label="Show food menu categories"
              className="ml-1 text-ink hover:text-saffron transition-colors"
            >
              <ChevronDownIcon className="w-4 h-4" />
            </button>
          </div>

          {menu.showFoodMenu && (
            <div className="absolute top-full left-0 z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-gold/40 bg-ivory shadow-xl">
              <div className="py-2">
                {menu.foodMenuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={`/food-menu?category=${encodeURIComponent(item.name)}`}
                    onClick={(event) => menu.handleFoodMenuItemClick(event, item.name)}
                    className="block px-4 py-2.5 text-sm text-ink transition-colors hover:bg-cream hover:text-maroon"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {menu.navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => menu.setActiveLink(link.name)}
            className={`whitespace-nowrap text-sm font-medium tracking-wide transition-colors ${linkClass(
              menu.activeLink === link.name,
            )}`}
          >
            {link.name}
          </Link>
        ))}
      </nav>

      <div data-header-menu className="relative justify-self-end">
        <button
          type="button"
          onClick={menu.toggleOrderOnline}
          onPointerEnter={onMouseHover(menu.openOrderOnline)}
          className="sv-btn whitespace-nowrap px-4 text-sm"
        >
          <ShoppingBag size={16} className="shrink-0 text-white" />
          <span>Order Online</span>
        </button>

        {menu.showOrderOnline && (
          <div className="absolute top-full right-0 z-50 mt-2 w-[32rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl border border-gold/40 bg-ivory shadow-xl">
            <div className="grid gap-4 p-4 md:grid-cols-[1.1fr_1.4fr]">
              <div className="rounded-2xl border border-gold/30 bg-cream/70 p-4">
                <p className="sv-eyebrow mb-3">Order options</p>
                {menu.selectedBranch ? (
                  <OrderOptionLinks branch={menu.selectedBranch} onSelect={menu.closeOrderOnline} />
                ) : (
                  <p className="text-sm text-ink-muted">
                    Select a branch on the right to show online ordering options.
                  </p>
                )}
              </div>

              <div>
                <h3 className="sv-heading mb-3 text-lg">Order online from a branch</h3>
                <OrderBranchList
                  branches={menu.orderBranches}
                  selectedId={menu.selectedOrderBranch}
                  onToggle={menu.toggleOrderBranch}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
