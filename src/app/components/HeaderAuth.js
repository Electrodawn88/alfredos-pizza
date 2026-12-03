import Link from "next/link";
import { getUser } from "../actions/auth.actions";
import { LogoutButton } from "./LogoutButton";

export async function HeaderAuth() {
  const user = await getUser();

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/login"
          className="rounded-sm px-2 py-2 text-[13px] font-semibold text-dough transition-colors hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust sm:px-3 sm:text-sm"
        >
          Entrar
        </Link>
        <Link
          href="/register"
          className="rounded-[3px] bg-crust px-3 py-2 text-[13px] font-bold text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust sm:px-4 sm:text-sm"
        >
          Crear cuenta
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 border-l border-line pl-3">
      <span className="hidden max-w-[10rem] truncate text-xs text-muted sm:block">
        {user.email}
      </span>
      <LogoutButton />
    </div>
  );
}
