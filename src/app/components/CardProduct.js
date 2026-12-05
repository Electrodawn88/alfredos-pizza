"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteProduct } from "../actions/products.actions";
import Logo from "./Logo";

export function CardProduct({ product, canManage = false }) {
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
    <article className="group flex w-full flex-col border border-line bg-panel transition-colors hover:border-crust/60">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-night">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 384px"
            loading="eager"
            data-product-image=""
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Logo className="size-20 opacity-70" />
          </div>
        )}
        <span className="absolute left-2 top-2 border border-line bg-night/85 px-2 py-1 text-[10px] font-semibold text-dough">
          En carta
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-xl leading-tight text-paper">
            {product.name}
          </h2>
          <span className="whitespace-nowrap font-semibold tabular-nums text-crust">
            ${Number(product.price).toFixed(2)}
          </span>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-dough/70">
          {product.description || "Sin descripción."}
        </p>

        {canManage && error && (
          <p role="alert" className="text-sm text-ember">
            {error}
          </p>
        )}

        {canManage && (
          <div className="mt-2 flex gap-2">
            <Link
              href={`/product/${product.id}/edit`}
              className="flex-1 rounded-[3px] border border-line-strong px-3 py-2 text-center text-sm font-semibold text-dough transition-colors hover:border-crust hover:text-crust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crust"
            >
              Editar
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              disabled={isPending}
              className="flex-1 rounded-[3px] border border-sauce/60 px-3 py-2 text-sm font-semibold text-ember transition-colors hover:bg-sauce hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember disabled:opacity-50"
            >
              {isPending ? "Eliminando..." : "Eliminar"}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
