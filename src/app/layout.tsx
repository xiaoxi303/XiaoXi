import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "XiaoXi | AI Motion & Creative Design",
  description: "A highly customized portfolio utilizing Next.js 15, Tailwind v4, and Framer Motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fbfbfd] dark:bg-[#030303] text-neutral-900 dark:text-neutral-100 transition-colors duration-500">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <footer className="w-full py-8 text-center text-[10px] uppercase font-bold tracking-wider text-neutral-400 dark:text-neutral-500 select-none pointer-events-none">
          AI Creator @ XiaoXi
        </footer>
      </body>
    </html>
  );
}
