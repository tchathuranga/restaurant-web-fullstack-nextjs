"use client";

import { MouseEvent, useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { NAVIGATION_LINKS } from "@/constants/headerContent";
import { getAllNews } from "@/services/newsService";
import { useBranches } from "@/hooks/useBranches";
import { useMenuCategories } from "@/hooks/useMenuCategories";

export type OrderOption = "Uber" | "PickMe";

export const ORDER_OPTIONS: OrderOption[] = ["Uber", "PickMe"];

// Only these branches take Uber Eats and PickMe orders, so only they appear in the "Order Online" list.
// Matched against the branch name, so "Sri Vihar – Nugegoda" counts as Nugegoda.
export const ONLINE_ORDER_BRANCHES = ["Thummulla", "Nugegoda", "Dehiwala"];

function takesOnlineOrders(name: string): boolean {
  const lowerName = name.toLowerCase();
  return ONLINE_ORDER_BRANCHES.some((branch) => lowerName.includes(branch.toLowerCase()));
}

export interface HeaderBranch {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  orderLinks: Record<OrderOption, string>;
}

// All header state lives here because the desktop and mobile layouts open and close the same menus
export function useHeaderMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [showOpeningHours, setShowOpeningHours] = useState(false);
  const [showOrderOnline, setShowOrderOnline] = useState(false);
  const [showFoodMenu, setShowFoodMenu] = useState(false);
  const [selectedOrderBranch, setSelectedOrderBranch] = useState<string | null>(null);
  const [activeLink, setActiveLink] = useState("");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [hasNews, setHasNews] = useState(false);
  const { branches: storedBranches } = useBranches();
  const foodMenuItems = [{ name: "All" }, ...useMenuCategories()];

  const branches: HeaderBranch[] = storedBranches.map((branch) => ({
    id: branch._id as string,
    name: branch.name,
    address: branch.address,
    hours: branch.hours,
    phone: branch.phone,
    orderLinks: {
      Uber: branch.uberUrl || "",
      PickMe: branch.pickmeUrl || "",
    },
  }));

  useEffect(() => {
    // The News Feed link is optional, so a failed fetch just leaves it hidden
    getAllNews().then((result) => {
      if (result.success) setHasNews((result.data || []).length > 0);
    });
  }, []);

  const handleFoodMenuItemClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, dishName: string) => {
      event.preventDefault();

      setActiveLink("Food Menu");
      setShowFoodMenu(false);
      setShowMobileMenu(false);

      if (pathname === "/food-menu") {
        // Already on the menu page: tell it to switch category without a navigation
        window.dispatchEvent(new CustomEvent("food-menu-select", { detail: dishName }));
      } else {
        router.push(`/food-menu?category=${encodeURIComponent(dishName)}`);
      }
    },
    [pathname, router],
  );

  // The three dropdowns overlap on narrower laptops, so opening one closes the others
  const showOnly = (menu: "hours" | "food" | "order") => {
    setShowOpeningHours(menu === "hours");
    setShowFoodMenu(menu === "food");
    setShowOrderOnline(menu === "order");
  };

  return {
    branches,
    orderBranches: branches.filter((branch) => takesOnlineOrders(branch.name)),
    foodMenuItems,
    navLinks: NAVIGATION_LINKS.filter((link) => link.name !== "News Feed" || hasNews),

    activeLink,
    setActiveLink,

    showOpeningHours,
    openOpeningHours: () => showOnly("hours"),
    toggleOpeningHours: () => (showOpeningHours ? setShowOpeningHours(false) : showOnly("hours")),

    showFoodMenu,
    openFoodMenu: () => showOnly("food"),
    toggleFoodMenu: () => (showFoodMenu ? setShowFoodMenu(false) : showOnly("food")),
    handleFoodMenuItemClick,

    showOrderOnline,
    openOrderOnline: () => showOnly("order"),
    toggleOrderOnline: () => (showOrderOnline ? setShowOrderOnline(false) : showOnly("order")),
    closeOrderOnline: () => {
      setShowOrderOnline(false);
      setShowMobileMenu(false);
    },
    selectedOrderBranch,
    selectedBranch: branches.find((branch) => branch.id === selectedOrderBranch) ?? null,
    toggleOrderBranch: (id: string) => setSelectedOrderBranch((current) => (current === id ? null : id)),

    showMobileMenu,
    toggleMobileMenu: () => setShowMobileMenu((open) => !open),
    closeMobileMenu: () => setShowMobileMenu(false),

    anyMenuOpen: showOpeningHours || showOrderOnline || showFoodMenu || showMobileMenu,
    closeAllMenus: () => {
      setShowOpeningHours(false);
      setShowOrderOnline(false);
      setShowFoodMenu(false);
      setShowMobileMenu(false);
    },
  };
}

export type HeaderMenu = ReturnType<typeof useHeaderMenu>;
