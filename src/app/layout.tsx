import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "ITVision360 | Industrial Automation & Enterprise AI Solutions",
  description:
    "ITVision360 delivers integrated solutions in industrial automation, AI strategy, asset management, and enterprise IT services. Fortune 500 trusted since 2011.",
  keywords: "industrial automation, AI strategy, IoT, cloud solutions, enterprise IT, asset management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}var c=document.documentElement.classList;c.remove('dark','light');c.add(t)}catch(e){}if('scrollRestoration' in history){history.scrollRestoration='manual'}window.scrollTo(0,0)})()` }} />
      </head>
      <body className="antialiased bg-white text-slate-900 dark:bg-dark-950 dark:text-slate-100 min-h-screen">
        <ScrollToTop />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
