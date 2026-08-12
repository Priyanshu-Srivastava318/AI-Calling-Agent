import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "AI Voice Agent",
  description: "AI Calling Agent platform - internal dashboard",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
