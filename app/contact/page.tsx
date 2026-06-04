import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { ContactVisit } from "@/components/contact/ContactVisit";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact",
  description: "Temple address, map, contact form, and travel guidance.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactVisit />;
}
