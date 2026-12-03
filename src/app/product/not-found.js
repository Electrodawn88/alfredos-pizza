import Link from "next/link";
import Logo from "../components/Logo";

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <Logo className="size-16 opacity-80" />
      <p className="text-xs font-semibold text-crust">Producto no encontrado</p>
      <h1 className="font-display text-3xl text-paper">
        Esta pizza no está en la carta
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-dough/70">
        El producto no existe o fue eliminado del catálogo.
      </p>
      <Link
        href="/product"
        className="mt-2 rounded-[3px] bg-crust px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
      >
        Volver al catálogo
      </Link>
    </section>
  );
}
