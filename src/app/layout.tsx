import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GraceLock - Prayer Lock App",
  description:
    "Block distracting apps until you pray. Pause, pray, and refocus on what matters.",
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
