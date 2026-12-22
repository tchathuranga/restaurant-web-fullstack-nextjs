import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Share Your Feedback | Sri Vihar",
  description:
    "Tell us about your visit or order. Your compliments and concerns help Sri Vihar keep delivering authentic Indian vegetarian hospitality across every branch.",
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
