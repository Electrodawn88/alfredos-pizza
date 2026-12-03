import { Fraunces, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import ServiceWorkerRegister from "./components/ServiceWorkerRegister";
import { HeaderAuth } from "./components/HeaderAuth";
import { HeaderNav } from "./components/HeaderNav";
import Logo from "./components/Logo";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Alfredo's Pizza | Pizzería temática",
  description: "Pizzas artesanales, arcade y misterio. Bienvenido a Alfredo's Pizza.",
  manifest: "/manifest.webmanifest",
};

export const viewport = {
  themeColor: "#0e0b08",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${plexSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-night font-sans text-paper">
        <header className="sticky top-0 z-50 border-b border-line bg-night/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-sm transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crust"
            >
              <Logo className="size-9" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold tracking-tight text-paper">
                  Alfredo&apos;s
                </span>
                <span className="mt-1 hidden text-[11px] font-medium text-muted sm:block">
                  Pizzería temática
                </span>
              </span>
            </Link>

            <div className="hidden items-center gap-6 md:flex">
              <HeaderNav />
              <HeaderAuth />
            </div>
            <div className="md:hidden">
              <HeaderAuth />
            </div>
          </div>

          <div className="border-t border-line/70 md:hidden">
            <div className="mx-auto max-w-6xl px-2 sm:px-4">
              <HeaderNav />
            </div>
          </div>
        </header>

        <ServiceWorkerRegister />
        <div className="flex flex-1 flex-col">{children}</div>

        <footer className="border-t border-line bg-night">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div>
              <p className="font-display text-lg text-paper">Alfredo&apos;s Pizza</p>
              <p className="mt-1 text-sm text-muted">
                Pizzas artesanales, arcade y misterio.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-muted">
                © {new Date().getFullYear()} Alfredo&apos;s Pizza
              </span>
              <svg
                className="h-6 w-24 text-dough/40"
                viewBox="0 0 96 24"
                aria-hidden="true"
                fill="currentColor"
              >
                <rect x="0" y="0" width="3" height="24" />
                <rect x="6" y="0" width="1" height="24" />
                <rect x="10" y="0" width="5" height="24" />
                <rect x="18" y="0" width="2" height="24" />
                <rect x="23" y="0" width="1" height="24" />
                <rect x="27" y="0" width="4" height="24" />
                <rect x="34" y="0" width="1" height="24" />
                <rect x="38" y="0" width="3" height="24" />
                <rect x="44" y="0" width="2" height="24" />
                <rect x="49" y="0" width="5" height="24" />
                <rect x="57" y="0" width="1" height="24" />
                <rect x="61" y="0" width="2" height="24" />
                <rect x="66" y="0" width="4" height="24" />
                <rect x="73" y="0" width="1" height="24" />
                <rect x="77" y="0" width="3" height="24" />
                <rect x="83" y="0" width="2" height="24" />
                <rect x="88" y="0" width="5" height="24" />
              </svg>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
