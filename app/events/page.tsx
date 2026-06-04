import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { FestivalCalendar } from "@/components/events/FestivalCalendar";

export const metadata: Metadata = generatePageMetadata({
  title: "Events",
  description: "Annual festival calendar, Maha Shivaratri, Pradosham, and abhishekam schedule.",
  path: "/events",
});

export default function EventsPage() {
  return <FestivalCalendar />;
}
