import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OpenFit",
  description: "Open-source fitness and nutrition tracking."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="bg-orb bg-orb-one" />
        <div className="bg-orb bg-orb-two" />
        {children}
      </body>
    </html>
  );
}
