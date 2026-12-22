import { BranchProps } from "@/types/branch";

// Used until branches are added from the dashboard
export const DEFAULT_BRANCHES: BranchProps[] = [
  {
    _id: "default-1",
    name: "Sri Vihar – Thummulla",
    address: "3, Sri Sambuddhathva Jayanthi Mawatha, Colombo 05, Sri Lanka",
    hours: "10:00 AM - 10:00 PM",
    phone: "+94 11 259 6597",
    uberUrl: "https://www.ubereats.com/lk/store/sri-vihar-havelock/SAO0JNhOQeKKtYKeE4V0IA",
    pickmeUrl: "https://food.pickme.lk/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Vihar+Restaurant+Thummulla%2C+3+Sri+Sambuddhathva+Jayanthi+Mawatha%2C+Colombo",
  },
  {
    _id: "default-2",
    name: "Sri Vihar – Nugegoda",
    address: "280 High Level Road, Nugegoda, Sri Lanka",
    hours: "10:00 AM - 10:00 PM",
    phone: "+94 11 282 9298",
    uberUrl: "https://www.ubereats.com/lk/store/sri-vihar-nugegoda/xEm-qJG8SvaLzY_A7aV_sA",
    pickmeUrl: "https://food.pickme.lk/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Vihar+Nugegoda%2C+280+High+Level+Road%2C+Nugegoda",
  },
  {
    _id: "default-3",
    name: "Sri Vihar – Dehiwala",
    address: "No 27, Station road, Dehiwala",
    hours: "10:00 AM - 10:00 PM",
    phone: "0112 734 343",
    uberUrl: "https://www.ubereats.com/lk/search?q=Sri%20Vihar%20Dehiwala",
    pickmeUrl: "https://pickme-app-sl.onelink.me/Fore?af_xp=custom&pid=custom&deep_link_value=outletDetailScreen&af_dp=afpickmesl%3A%2F%2F&merchant_id=54224&service_code=FOOD_DELIVERY&route_type=food_and_market&route=outletDetailScreen",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Vihar+Dehiwala%2C+27+Station+Road%2C+Dehiwala",
  },
  {
    _id: "default-4",
    name: "Sri Vihar – Kelaniya",
    address: "No 10, Vihara MAwatha, Kelaniya",
    hours: "10:00 AM - 10:00 PM",
    phone: "0112 269 099",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Vihar+Kelaniya%2C+10+Vihara+Mawatha%2C+Kelaniya",
  },
  {
    _id: "default-5",
    name: "Sri Vihar – Wattala",
    address: "No 313, Negombo road, Wattala",
    hours: "10:00 AM - 10:00 PM",
    phone: "0112 949 422",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sri+Vihar+Wattala%2C+313+Negombo+Road%2C+Wattala",
  },
];

// "Sri Vihar – Nugegoda" -> "Nugegoda"
export function shortBranchName(name: string): string {
  return name.replace(/^\s*Sri Vihar\s*[–—-]?\s*/i, "").trim() || name;
}

// ["A", "B", "C"] -> "A, B, and C"
export function joinNames(names: string[]): string {
  if (names.length <= 2) return names.join(" and ");
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

// The branch's saved Google Maps link, or a Maps search for its name and address when none is saved
export function branchMapUrl(branch: Pick<BranchProps, "name" | "address" | "mapUrl">): string {
  if (branch.mapUrl) return branch.mapUrl;
  const query = encodeURIComponent(`${branch.name}, ${branch.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

// Digits only, with a Sri Lankan local number ("011 259 6597", "077...") turned into the international form
function internationalDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("94")) return digits;
  if (digits.startsWith("0")) return `94${digits.slice(1)}`;
  return digits;
}

// tel: link for a phone number as written on the website
export function telHref(phone: string): string {
  return `tel:+${internationalDigits(phone)}`;
}

// wa.me chat link with an optional pre-filled message, or "" when the branch has no WhatsApp number
export function whatsappHref(whatsapp: string | undefined, message?: string): string {
  const digits = whatsapp ? internationalDigits(whatsapp) : "";
  if (!digits) return "";
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
