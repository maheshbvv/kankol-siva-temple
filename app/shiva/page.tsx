import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { ShivaHero } from "@/components/shiva/ShivaHero";
import { ShivaForms } from "@/components/shiva/ShivaForms";
import { SacredSymbols } from "@/components/shiva/SacredSymbols";
import { Names108 } from "@/components/shiva/Names108";
import { Mantras } from "@/components/shiva/Mantras";

export const metadata: Metadata = generatePageMetadata({
  title: "Lord Shiva",
  description: "A devotional page on Shiva, his forms, symbols, names, and mantras.",
  path: "/shiva",
});

export default function ShivaPage() {
  return (
    <main>
      <ShivaHero />
      <ShivaForms />
      <SacredSymbols />
      <Names108 />
      <Mantras />
    </main>
  );
}
