import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muse",
  description:
    "The wingman to your relationship, Muse empowers couples with science based tools to grow, connect, and create meaningful experiences together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
