import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { BranchHoursList, OrderBranchList, OrderOptionLinks } from "@/components/header/BranchPanels";
import { ChevronDownIcon, ClockIcon } from "@/components/header/icons";
import { HeaderMenu } from "@/components/header/useHeaderMenu";

const linkClass = (active: boolean) => (active ? "text-saffron" : "text-ink hover:text-saffron");

// Header row for large screens: opening hours on the left, links in the centre, ordering on the right
export default function DesktopNav({ menu }: { menu: HeaderMenu }) {
  return (
    <div className="hidden lg:flex items-center justify-center relative">
      <div className="absolute left-0">
        <button
          onClick={menu.toggleOpeningHours}
          onMouseEnter={menu.toggleOpeningHours}
          className="sv-btn-outline text-sm"
        >
          <ClockIcon className="w-4 h-4" />
          {/* The long label collides with the centre links on narrower laptops */}
          <span className="hidden xl:inline">Find out our opening hours</span>
          <span className="xl:hidden">Opening hours</span>
        </button>

        {menu.showOpeningHours && (
          <div className="absolute top-full left-0 z-50 mt-2 w-[28rem] max-w-[calc(100vw-1rem)] overflow-hidden rounded-3xl border border-gold/40 bg-ivory shadow-xl">
            <BranchHoursList branches={menu.branches} addressClassName="pr-18" />
          </div>
        )}
      </div>

      <nav className="flex space-x-8 items-center">
        <div className="relative">
          <div className="flex items-center">
            <Link
              href="/food-menu"
              onClick={() => menu.setActiveLink("Food Menu")}
              onMouseEnter={menu.toggleFoodMenu}
              className={`text-sm font-medium tracking-wide transition-colors ${linkClass(
                menu.activeLink === "Food Menu",
              )}`}
            >
              Food Menu
            </Link>
            <button onClick={menu.toggleFoodMenu} className="ml-1 text-ink hover:text-saffron transition-colors">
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

      <div className="absolute right-0">
        <button
          type="button"
          onClick={menu.toggleOrderOnline}
          onMouseEnter={menu.toggleOrderOnline}
          className="sv-btn px-4 text-xs sm:text-sm"
        >
          <ShoppingBag size={16} className="text-white" />
          <span>Order Online</span>
        </button>

        {menu.showOrderOnline && (
          <div className="absolute top-full right-0 z-50 mt-2 w-[32rem] max-w-[calc(100vw-1rem)] overflow-hidden rounded-3xl border border-gold/40 bg-ivory shadow-xl">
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
                  branches={menu.branches}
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
