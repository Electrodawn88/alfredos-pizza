"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteProduct } from "../actions/products.actions";

export function CardProduct({ product }) {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!window.confirm(`¿Eliminar "${product.name}"?`)) return;

    setError(null);
    startTransition(async () => {
      const result = await deleteProduct(product.id);

      if (result.error) {
        setError(result.error);
        return;
      }

      router.refresh();
    });
  };

  return (
    <article className="flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/80 shadow-lg transition-colors hover:border-violet-800">
      <div className="relative h-48 w-full bg-zinc-900">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 384px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl" aria-hidden="true">
            🍕
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-bold text-zinc-50">{product.name}</h2>
        <p className="flex-1 text-sm text-zinc-400">
          {product.description || "Sin descripción."}
        </p>
        <p className="text-xl font-bold text-amber-400">
          ${Number(product.price).toFixed(2)}
        </p>

        {error && (
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="mt-2 flex gap-2">
          <Link
            href={`/product/${product.id}/edit`}
            className="flex-1 rounded-xl border border-zinc-700 px-3 py-2 text-center text-sm font-semibold text-zinc-200 transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            Editar
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className="flex-1 rounded-xl bg-red-700 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 disabled:opacity-50"
          >
            {isPending ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </article>
  );
}
