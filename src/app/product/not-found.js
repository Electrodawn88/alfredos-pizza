import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center">
      <p className="text-5xl" aria-hidden="true">
        🍕
      </p>
      <h1 className="text-2xl font-bold text-zinc-50">Producto no encontrado</h1>
      <p className="max-w-md text-sm text-zinc-400">
        Ese producto no existe o fue eliminado del catálogo.
      </p>
      <Link
        href="/product"
        className="rounded-xl bg-violet-600 px-4 py-2 font-bold text-white transition-colors hover:bg-violet-500"
      >
        Volver al catálogo
      </Link>
    </section>
  );
}
