import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrayGuard - Pray Before You Scroll",
  description:
    "Lock distracting apps behind a 2-minute guided prayer. Build a real prayer habit, one unlock at a time. Available on iOS.",
  openGraph: {
    title: "PrayGuard - Pray Before You Scroll",
    description:
      "Lock distracting apps behind a 2-minute guided prayer. Build a real prayer habit, one unlock at a time.",
    type: "website",
    siteName: "PrayGuard",
  },
  twitter: {
    card: "summary_large_image",
    title: "PrayGuard - Pray Before You Scroll",
    description:
      "Lock distracting apps behind a 2-minute guided prayer. Build a real prayer habit, one unlock at a time.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
