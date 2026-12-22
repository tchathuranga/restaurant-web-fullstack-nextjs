// Choices on the Feedback form. The dashboard reads the same values, so keep the two apps in step.
export const FEEDBACK_TYPES = ["Compliment", "Complaint"] as const;
export const FEEDBACK_FOCUS_AREAS = ["Food", "Service"] as const;

// Offered after the branch names in the Branch / Location dropdown
export const FEEDBACK_EXTRA_LOCATIONS = ["Online / Delivery Order", "General"] as const;

export type FeedbackType = (typeof FEEDBACK_TYPES)[number];
export type FeedbackFocusArea = (typeof FEEDBACK_FOCUS_AREAS)[number];

// Longest values the database columns accept
export const FEEDBACK_LIMITS = {
  branch: 100,
  message: 5000,
  name: 100,
  email: 255,
  phone: 50,
} as const;

export interface FeedbackSubmission {
  type: string;
  focusArea: string;
  branch: string;
  visitDate: string; // YYYY-MM-DD or ""
  rating: number | null;
  message: string;
  name: string;
  email: string;
  phone: string;
  wantsFollowUp: boolean;
  // Hidden from people; bots that fill every field get a silent success and nothing is saved
  website?: string;
}
