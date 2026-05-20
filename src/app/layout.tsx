import Footer from "@/app/_components/footer";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import cn from "classnames";
import { ThemeSwitcher } from "./_components/theme-switcher";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `Only Major Finacial Updates from Indian Markets`,
  description: `Indian Finance, Explained Simply For Retail Investor Regularly.`,
  openGraph: {
    images: ['/favicon/favicon.jpg'],
  },
  icons: {
    icon: "/favicon/favicon.jpg",
    shortcut: "/favicon/favicon.jpg",
    apple: "/favicon/favicon.jpg",
  },
   robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" />
      </head>
      <body
        className={cn(inter.className, "dark:bg-slate-900 dark:text-slate-400")}
      >
        <ThemeSwitcher />
        <div className="min-h-screen">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
