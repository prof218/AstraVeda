import type { PricingPlan } from "@/types";

/** Consultation fees as published on msastrologer.com. */
export const pricingPlans: PricingPlan[] = [
  {
    id: "one-question",
    name: "Ask 1 Question",
    price: 1100,
    duration: "10 minutes",
    modes: ["Phone"],
    features: ["One question, answered clearly", "Read from your birth chart", "Quick and focused"],
    bookingService: "one-question",
  },
  {
    id: "phone-30",
    name: "Phone Consultation",
    price: 2100,
    duration: "30 minutes",
    modes: ["Phone"],
    features: ["Your main concerns, in depth", "Timing and next steps", "Simple, low-cost remedies", "Completely confidential"],
    highlighted: true,
    bookingService: "phone-30",
  },
  {
    id: "email-3",
    name: "Email Consultation",
    price: 1100,
    duration: "Reply in 7–10 days",
    modes: ["Email"],
    features: ["Up to 3 questions", "Detailed written answers", "Ideal if you live abroad"],
    bookingService: "email-3",
  },
];
