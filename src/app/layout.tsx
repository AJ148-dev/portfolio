import type { Metadata } from "next";
import { Dela_Gothic_One, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const display = Dela_Gothic_One({ variable: "--font-dela", weight: "400", preload: false });
const body = Zen_Kaku_Gothic_New({
  variable: "--font-body",
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arihant Jain · Software Engineer",
  description:
    "Software engineer building full-stack products and AI agents. SWE Intern at Google Cloud, CS at Delhi Technological University.",
  openGraph: {
    title: "Arihant Jain · Software Engineer",
    description: "Full-stack products and AI agents. SWE Intern at Google Cloud.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} antialiased`}>{children}</body>
    </html>
  );
}
