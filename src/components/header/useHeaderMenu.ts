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

export function takesOnlineOrders(name: string): boolean {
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

  const anyMenuOpen = showOpeningHours || showOrderOnline || showFoodMenu || showMobileMenu;

  // Every way of closing the Order Online panel also clears the chosen branch, so it always reopens on the branch list
  const setOrderOnlineOpen = useCallback((open: boolean) => {
    setShowOrderOnline(open);
    if (!open) setSelectedOrderBranch(null);
  }, []);

  const closeAllMenus = useCallback(() => {
    setShowOpeningHours(false);
    setOrderOnlineOpen(false);
    setShowFoodMenu(false);
    setShowMobileMenu(false);
  }, [setOrderOnlineOpen]);

  // While a menu is open, a press anywhere outside the menus and their buttons closes it, and so does Escape.
  // Menus and their buttons carry data-header-menu. A page-wide listener is used instead of a full-screen
  // overlay because the header's backdrop blur would confine a `fixed` overlay to the header itself.
  useEffect(() => {
    if (!anyMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest("[data-header-menu]")) return;
      closeAllMenus();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAllMenus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [anyMenuOpen, closeAllMenus]);

  // The three dropdowns overlap on narrower laptops, so opening one closes the others
  const showOnly = (menu: "hours" | "food" | "order") => {
    setShowOpeningHours(menu === "hours");
    setShowFoodMenu(menu === "food");
    setOrderOnlineOpen(menu === "order");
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
    hideOpeningHours: () => setShowOpeningHours(false),

    showFoodMenu,
    openFoodMenu: () => showOnly("food"),
    toggleFoodMenu: () => (showFoodMenu ? setShowFoodMenu(false) : showOnly("food")),
    hideFoodMenu: () => setShowFoodMenu(false),
    handleFoodMenuItemClick,

    showOrderOnline,
    openOrderOnline: () => showOnly("order"),
    toggleOrderOnline: () => (showOrderOnline ? setOrderOnlineOpen(false) : showOnly("order")),
    hideOrderOnline: () => setOrderOnlineOpen(false),
    // Called after an Uber/PickMe link is chosen
    closeOrderOnline: () => {
      setOrderOnlineOpen(false);
      setShowMobileMenu(false);
    },
    selectedOrderBranch,
    selectedBranch: branches.find((branch) => branch.id === selectedOrderBranch) ?? null,
    toggleOrderBranch: (id: string) => setSelectedOrderBranch((current) => (current === id ? null : id)),

    showMobileMenu,
    toggleMobileMenu: () => setShowMobileMenu((open) => !open),
    closeMobileMenu: () => setShowMobileMenu(false),

    anyMenuOpen,
    closeAllMenus,
  };
}

export type HeaderMenu = ReturnType<typeof useHeaderMenu>;
