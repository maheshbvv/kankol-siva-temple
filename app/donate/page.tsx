import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { DonationForm } from "@/components/donate/DonationForm";

export const metadata: Metadata = generatePageMetadata({
  title: "Donate",
  description: "Support temple service through secure Razorpay donations.",
  path: "/donate",
});

export default function DonatePage() {
  return <DonationForm />;
}
