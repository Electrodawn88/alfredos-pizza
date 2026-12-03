import Link from "next/link";
import { getUser } from "../actions/auth.actions";
import { LogoutButton } from "./LogoutButton";

export async function HeaderAuth() {
  const user = await getUser();

  if (!user) {
    return (
      <div className="ml-1 flex items-center gap-2">
        <Link
          href="/login"
          className="rounded-full px-3 py-2 text-sm font-semibold text-zinc-300 transition-colors hover:text-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
        >
          Registro
        </Link>
      </div>
    );
  }

  return (
    <div className="ml-1 flex items-center gap-3 border-l border-zinc-800 pl-3">
      <span className="hidden max-w-[12rem] truncate text-sm text-zinc-400 sm:block">
        {user.email}
      </span>
      <LogoutButton />
    </div>
  );
}
