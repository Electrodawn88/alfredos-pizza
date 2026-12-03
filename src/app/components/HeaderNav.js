import Link from "next/link";

const linkClass =
  "shrink-0 rounded-sm px-3 py-2 text-sm font-medium text-dough transition-colors hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust";

export function HeaderNav() {
  return (
    <nav className="flex items-center gap-1 overflow-x-auto">
      <Link href="/" className={linkClass}>
        Inicio
      </Link>
      <Link href="/product" className={linkClass}>
        Productos
      </Link>
      <Link href="/contact" className={linkClass}>
        Contacto
      </Link>
    </nav>
  );
}
