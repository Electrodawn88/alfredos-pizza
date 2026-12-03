import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import ServiceWorkerRegister from "./components/ServiceWorkerRegister";
import { HeaderAuth } from "./components/HeaderAuth";
import { HeaderNav } from "./components/HeaderNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Alfredo's Pizza | Pizzería temática",
  description: "Pizzas artesanales, arcade y misterio. Bienvenido a Alfredo's Pizza.",
  manifest: "/manifest.webmanifest",
};

export const viewport = {
  themeColor: "#7c3aed",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-950 font-sans text-zinc-100">
        <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-red-700 text-lg shadow-lg shadow-violet-900/40">
                🍕
              </span>
              <span className="text-lg font-bold tracking-tight text-zinc-50">
                Alfredo&apos;s Pizza
              </span>
            </Link>

            <div className="flex items-center gap-1">
              <HeaderNav />
              <HeaderAuth />
            </div>
          </div>
        </header>
        <ServiceWorkerRegister />
        <div className="flex flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}
