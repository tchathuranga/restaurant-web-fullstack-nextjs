import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Function Booking | Sri Vihar",
  description:
    "Book birthdays, parties and VIP dining at Sri Vihar. Celebrate life’s special moments with authentic Indian vegetarian cuisine and warm hospitality.",
};

export default function FunctionBookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
