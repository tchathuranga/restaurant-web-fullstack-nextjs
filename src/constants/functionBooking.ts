export interface FunctionSection {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  // Sent in the WhatsApp message so staff know which function the guest is asking about
  inquiry: string;
  // Key the image is saved under in the dashboard (Website Settings → Banner images)
  imageKey: string;
  fallbackImage: string;
  imageAlt: string;
}

// Sections alternate image left / right in this order
export const FUNCTION_SECTIONS: FunctionSection[] = [
  {
    id: "birthday",
    title: "Birthday Bookings",
    subtitle: "Make every milestone memorable with great food and family warmth.",
    body: "Whether you are planning a lively kids’ birthday, a family dinner, or a milestone celebration with friends, Sri Vihar offers welcoming spaces and freshly prepared vegetarian favourites that everyone at the table will love. Let our team handle the service while you focus on celebrating.",
    inquiry: "Birthday Booking Inquiry",
    imageKey: "function-booking-birthday",
    fallbackImage: "/images/function-booking/birthday-celebration.jpg",
    imageAlt: "Children laughing around a party table as a boy blows out the candles on his birthday cake, with gold and peach balloons behind them",
  },
  {
    id: "party",
    title: "Party Bookings",
    subtitle: "Tailored dining for anniversaries, reunions, and private gatherings.",
    body: "From family get-togethers and festive celebrations to office parties and group feasts, our restaurants are equipped to host gatherings big and small. Enjoy aromatic curries, signature dosas, fresh breads, and attentive hospitality customized to suit your group.",
    inquiry: "Party Booking Inquiry",
    imageKey: "function-booking-party",
    fallbackImage: "/images/function-booking/party-thali-dinner.jpg",
    imageAlt: "Friends in festive Indian wear sharing vegetarian thalis, sweets and copper tumblers at a candlelit table",
  },
  {
    id: "vip",
    title: "VIP Bookings",
    subtitle: "Priority hospitality for distinguished guests and exclusive occasions.",
    body: "Hosting business partners, special guests, or an intimate private dinner? Our VIP dining experience offers dedicated service, comfortable priority seating, and carefully curated vegetarian dining delivered with discretion and care.",
    inquiry: "VIP Booking Inquiry",
    imageKey: "function-booking-vip",
    fallbackImage: "/images/function-booking/vip-dining-room.jpg",
    imageAlt: "An elegant dining room with carved white arches, a chandelier and tables set with upholstered wooden chairs",
  },
];
