import { telHref, whatsappHref } from "@/constants/branches";

export const FOOTER_TAGLINE = "Authentic Indian cuisine served with love and tradition.";

export const CONTACT_NUMBER = "011 259 65 97";
export const WHATSAPP_NUMBER = "077 462 37 42";
export const CONTACT_PHONE = { label: CONTACT_NUMBER, href: telHref(CONTACT_NUMBER) };
export const CONTACT_WHATSAPP = { label: "Chat on WhatsApp", href: whatsappHref(WHATSAPP_NUMBER) };
export const CONTACT_EMAIL = { label: "info@srivihar.lk", href: "mailto:info@srivihar.lk" };
export const CONTACT_FACEBOOK = { label: "Sri Vihar on Facebook", href: "https://www.facebook.com/Sriviharresturant" };

// Set to true to also show the round Facebook icon button below the contact details
export const SHOW_FACEBOOK = false;
export const FACEBOOK_URL = CONTACT_FACEBOOK.href;

export const FOOTER_QUICK_LINKS = [
  { name: "Home", href: "/" },
  { name: "Food-menu", href: "/food-menu" },
  { name: "Outdoor Catering", href: "/outdoor-catering" },
  { name: "Function Booking", href: "/function-booking" },
  { name: "Join the Team", href: "/join-the-team" },
  { name: "Contact Us", href: "/contact-us" },
  { name: "Feedback", href: "/feedback" },
  { name: "Our Story", href: "/our-story" },
];
