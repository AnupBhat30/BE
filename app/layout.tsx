import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Last Days",
  description: "A worn-paper countdown for the final semester.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
