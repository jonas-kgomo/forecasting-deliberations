import type { Metadata } from "next";
import { GeistSerif } from "geist/font/serif/variable";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "the Ground",
    template: "%s — the Ground",
  },
  description:
    "High-stakes questions, written so anyone with something true to say can answer. A wrong answer is a life, a wage, or a street.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSerif.variable}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
