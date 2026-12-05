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

      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.ready
          .then((registration) =>
            registration.active?.postMessage({ type: "CLEAR_PRIVATE_CACHES" })
          )
          .catch(() => {});
      }

      router.replace("/login");
      router.refresh();
    });
  };

  return (
    <div className="flex items-center gap-2">
      {error && <span className="hidden text-xs text-ember sm:inline">{error}</span>}
      <button
        type="button"
        onClick={handleLogout}
        disabled={isPending}
        className="rounded-[3px] border border-line-strong px-3 py-2 text-sm font-semibold text-dough transition-colors hover:border-crust hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust disabled:opacity-50"
      >
        {isPending ? "Saliendo..." : "Salir"}
      </button>
    </div>
  );
}
