"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { logout } from "../actions/auth.actions";

export function LogoutButton() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      const result = await logout();

      if (result.error) {
        setError(result.error);
        return;
      }

      if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "CLEAR_CACHES" });
      }

      router.replace("/login");
      router.refresh();
    });
  };

  return (
    <div className="flex items-center gap-2">
      {error && <span className="hidden text-xs text-red-400 sm:inline">{error}</span>}
      <button
        type="button"
        onClick={handleLogout}
        disabled={isPending}
        className="rounded-full border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-200 transition-colors hover:border-violet-500 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 disabled:opacity-50"
      >
        {isPending ? "Saliendo..." : "Salir"}
      </button>
    </div>
  );
}
