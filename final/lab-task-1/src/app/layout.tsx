import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AIUB Course Registration",
  description: "AWT Lab Task 1 — AIUB Course Registration System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}