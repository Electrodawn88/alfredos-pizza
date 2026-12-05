"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";

export function OfflineGuard({ description, children }) {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const updateStatus = () => setIsOffline(!navigator.onLine);

    updateStatus();
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  if (!isOffline) return children;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="paper-grain relative w-full border border-ink/20 bg-paper p-6 text-ink shadow-[10px_10px_0_rgba(0,0,0,0.45)] sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3 border-b border-ink/25 pb-5">
        <Logo className="size-11" />
        <div>
          <p className="text-xs font-semibold text-sauce">Sin conexión</p>
          <h1 className="font-display text-2xl">Fuera de servicio</h1>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-ink/75">{description}</p>
      <p className="mt-3 text-sm leading-relaxed text-ink/60">
        Revisa tu conexión y vuelve a intentarlo. Las páginas que ya visitaste
        siguen disponibles sin conexión.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-[3px] bg-sauce px-4 py-2.5 font-bold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sauce"
        >
          Reintentar
        </button>
        <Link
          href="/"
          className="rounded-[3px] border border-ink/25 px-4 py-2.5 text-center font-bold text-ink transition-colors hover:border-sauce hover:text-sauce focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sauce"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
