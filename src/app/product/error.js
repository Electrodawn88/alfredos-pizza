"use client";

export default function ProductError({ reset }) {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center">
      <h1 className="text-2xl font-bold text-zinc-50">
        Algo salió mal en la pizzería
      </h1>
      <p className="max-w-md text-sm text-zinc-400">
        No pudimos cargar el catálogo. Inténtalo de nuevo.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-xl bg-violet-600 px-4 py-2 font-bold text-white transition-colors hover:bg-violet-500"
      >
        Reintentar
      </button>
    </section>
  );
}
