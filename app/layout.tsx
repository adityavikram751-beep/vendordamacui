import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DAMAC | Vendor Pre-Qualification Portal",
  description: "AI-Powered Supplier Intelligence Platform by SustainInsight",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-ios-bg text-ios-label">
        {children}
      </body>
    </html>
  );
}
