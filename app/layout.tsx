import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Justefy — Digital Marketing Agency",
  description: "Justefy helps you achieve real growth through data-driven digital marketing.",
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
