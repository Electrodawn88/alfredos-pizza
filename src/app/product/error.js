"use client";

export default function ProductError({ reset }) {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <p className="border border-sauce/50 bg-sauce/10 px-3 py-1 text-xs font-semibold text-ember">
        Fallo de señal
      </p>
      <h1 className="font-display text-3xl text-paper">
        Algo salió mal en la cocina
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-dough/70">
        No pudimos cargar el catálogo. Revisa la conexión e inténtalo de nuevo.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-[3px] bg-crust px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
      >
        Reintentar
      </button>
    </section>
  );
}
