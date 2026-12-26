import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JoinTrack Pro",
  description: "Telegram join-request tracking and conversion analytics workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
