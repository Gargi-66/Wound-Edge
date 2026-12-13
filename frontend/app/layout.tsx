import "./globals.css";
import type { Metadata } from "next";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  title: "WoundTrack Edge — Observe. Analyse. Monitor.",
  description:
    "An AI-assisted medical research platform for longitudinal wound-image observation, segmentation, and healing-status classification.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden bg-[#F8F7F4] text-[#242424] antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
