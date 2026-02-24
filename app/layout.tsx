import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KnowYourself MVP",
  description: "AI-native personality profile API"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
