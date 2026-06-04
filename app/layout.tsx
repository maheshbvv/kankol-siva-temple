import type { Metadata } from "next";
import Script from "next/script";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { baseMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiUrl = process.env.NEXT_PUBLIC_UMAMI_URL;

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--color-void)] text-[var(--color-bhasma)]">
        <PageWrapper>
          <LoadingScreen />
          <Navbar />
          {children}
          <Footer />
        </PageWrapper>
        {umamiWebsiteId && umamiUrl ? (
          <Script
            defer
            src={`${umamiUrl}/script.js`}
            data-website-id={umamiWebsiteId}
          />
        ) : null}
      </body>
    </html>
  );
}
