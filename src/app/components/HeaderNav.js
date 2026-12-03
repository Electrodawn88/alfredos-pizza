import Link from "next/link";
import { getUser } from "../actions/auth.actions";

const linkClass =
  "rounded-full px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400";

export async function HeaderNav() {
  const user = await getUser();

  return (
    <nav className="hidden items-center gap-1 md:flex">
      <Link href="/" className={linkClass}>
        Inicio
      </Link>
      {user && (
        <Link href="/product" className={linkClass}>
          Productos
        </Link>
      )}
      <Link href="/contact" className={linkClass}>
        Contacto
      </Link>
    </nav>
  );
}
